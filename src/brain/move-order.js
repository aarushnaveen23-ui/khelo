import { MATERIAL } from "./evaluation.js";

export function moveKey(move) {
  return move ? move.from + move.to + (move.promotion || "") : "";
}

export function scoreMove(move, preferredMove = "") {
  let score = 0;
  if (moveKey(move) === preferredMove) score += 1_000_000;

  if (move.captured) {
    const victim = MATERIAL[move.captured] || 0;
    const attacker = MATERIAL[move.piece] || 0;
    score += 10_000 + victim * 12 - attacker;
  }

  if (move.promotion) score += 8_000 + (MATERIAL[move.promotion] || 0);
  if (move.san?.includes("#")) score += 50_000;
  else if (move.san?.includes("+")) score += 450;
  if (move.san === "O-O" || move.san === "O-O-O") score += 250;

  const centreFiles = [2, 3, 4, 5];
  const centreRanks = ["3", "4", "5", "6"];
  if (centreFiles.includes(move.to.charCodeAt(0) - 97) && centreRanks.includes(move.to[1])) score += 24;
  if (move.piece === "n" && (move.from === "b1" || move.from === "g1" || move.from === "b8" || move.from === "g8")) score += 18;

  return score;
}

export function orderMoves(moves, preferredMove = "") {
  return [...moves].sort((a, b) => scoreMove(b, preferredMove) - scoreMove(a, preferredMove));
}
