import { evaluateForTurn } from "./evaluation.js";
import { moveKey, orderMoves } from "./move-order.js";

const INF = 1_000_000;
const MATE = 100_000;
const MAX_QUIESCENCE_PLY = 5;
const MAX_TABLE_ENTRIES = 60_000;

function terminalScore(game, ply) {
  if (game.isCheckmate()) return -MATE + ply;
  if (game.isDraw()) return 0;
  return null;
}

function quiescence(game, alpha, beta, ply, qDepth) {
  const terminal = terminalScore(game, ply);
  if (terminal !== null) return terminal;

  const inCheck = game.isCheck();
  const standPat = evaluateForTurn(game);
  if (!inCheck) {
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
  }
  if (qDepth >= MAX_QUIESCENCE_PLY) return inCheck ? standPat - 80 : standPat;

  let moves = game.moves({ verbose: true });
  if (!inCheck) moves = moves.filter((move) => move.captured || move.promotion);
  if (!moves.length) return inCheck ? -MATE + ply : standPat;

  moves = orderMoves(moves);
  for (const move of moves) {
    game.move({ from: move.from, to: move.to, promotion: move.promotion || "q" });
    const score = -quiescence(game, -beta, -alpha, ply + 1, qDepth + 1);
    game.undo();
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function negamax(game, depth, alpha, beta, ply, table) {
  const terminal = terminalScore(game, ply);
  if (terminal !== null) return terminal;
  if (depth <= 0) return quiescence(game, alpha, beta, ply, 0);

  const key = game.fen();
  const alphaOriginal = alpha;
  const betaOriginal = beta;
  const cached = table.get(key);
  let preferredMove = "";
  if (cached) {
    preferredMove = cached.bestMove || "";
    if (cached.depth >= depth) {
      if (cached.flag === "exact") return cached.score;
      if (cached.flag === "lower") alpha = Math.max(alpha, cached.score);
      else if (cached.flag === "upper") beta = Math.min(beta, cached.score);
      if (alpha >= beta) return cached.score;
    }
  }

  const moves = orderMoves(game.moves({ verbose: true }), preferredMove);
  if (!moves.length) return game.isCheck() ? -MATE + ply : 0;

  let bestScore = -INF;
  let bestMove = "";
  for (const move of moves) {
    game.move({ from: move.from, to: move.to, promotion: move.promotion || "q" });
    const score = -negamax(game, depth - 1, -beta, -alpha, ply + 1, table);
    game.undo();

    if (score > bestScore) {
      bestScore = score;
      bestMove = moveKey(move);
    }
    if (score > alpha) alpha = score;
    if (alpha >= beta) break;
  }

  if (table.size < MAX_TABLE_ENTRIES || table.has(key)) {
    const flag = bestScore <= alphaOriginal ? "upper"
      : bestScore >= betaOriginal ? "lower" : "exact";
    table.set(key, { depth, score: bestScore, flag, bestMove });
  }
  return bestScore;
}

export function searchBestMove(game, depth = 3) {
  if (!game || game.isGameOver()) return { move: null, candidates: [], depth: 0 };
  const safeDepth = Math.max(1, Math.min(4, Math.floor(Number(depth) || 1)));
  const table = new Map();
  const rootMoves = orderMoves(game.moves({ verbose: true }));
  const candidates = [];
  let alpha = -INF;

  for (const move of rootMoves) {
    game.move({ from: move.from, to: move.to, promotion: move.promotion || "q" });
    const score = -negamax(game, safeDepth - 1, -INF, -alpha, 1, table);
    game.undo();
    candidates.push({ move, score });
    if (score > alpha) alpha = score;
  }

  candidates.sort((a, b) => b.score - a.score);
  return {
    move: candidates[0]?.move || null,
    candidates,
    depth: safeDepth
  };
}
