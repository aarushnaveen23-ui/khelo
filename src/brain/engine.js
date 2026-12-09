import { evaluateWhite } from "./evaluation.js";
import { chooseBookMove, getOpeningBookInfo } from "./opening-book.js";
import { searchBestMove } from "./search.js";

const LEVEL_DEPTHS = Object.freeze([1, 2, 2, 3, 3, 4]);

export function chooseMove(game, options = {}) {
  if (!game || game.isGameOver()) return null;

  const level = Math.max(1, Math.min(6, Number(options.level) || 1));
  const style = options.style || "adaptive";
  const allowBook = options.book !== false;

  if (allowBook) {
    const bookMove = chooseBookMove(game);
    if (bookMove) return bookMove;
  }

  let depth = LEVEL_DEPTHS[level - 1];
  if (style === "gentle") depth = 1;
  if (style === "strong") depth = Math.max(3, depth);

  const result = searchBestMove(game, depth);
  if (!result.candidates.length) return null;

  const count = style === "strong" ? 1
    : style === "gentle" ? Math.min(8, result.candidates.length)
    : level <= 1 ? Math.min(8, result.candidates.length)
    : level === 2 ? Math.min(6, result.candidates.length)
    : level === 3 ? Math.min(4, result.candidates.length)
    : level === 4 ? Math.min(3, result.candidates.length)
    : level === 5 ? Math.min(2, result.candidates.length) : 1;

  return result.candidates[Math.floor(Math.random() * count)].move;
}

export function evaluatePosition(game) {
  return evaluateWhite(game);
}

export function getBrainInfo() {
  return Object.freeze({
    name: "KHELO Brain",
    version: "1.2.0",
    offline: true,
    levels: 6,
    maximumSearchDepth: 4,
    algorithms: ["negamax", "alpha-beta pruning", "quiescence search", "transposition table", "move ordering"],
    openingBook: getOpeningBookInfo()
  });
}
