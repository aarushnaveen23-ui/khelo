const MATERIAL = Object.freeze({ p: 100, n: 320, b: 335, r: 500, q: 900, k: 0 });

function findKing(board, color) {
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (piece?.type === "k" && piece.color === color) return { row, col };
    }
  }
  return null;
}

function isPassedPawn(board, row, col, color) {
  const enemy = color === "w" ? "b" : "w";
  for (let file = Math.max(0, col - 1); file <= Math.min(7, col + 1); file += 1) {
    for (let rank = 0; rank < 8; rank += 1) {
      const piece = board[rank][file];
      if (!piece || piece.type !== "p" || piece.color !== enemy) continue;
      if (color === "w" && rank < row) return false;
      if (color === "b" && rank > row) return false;
    }
  }
  return true;
}

function kingSafety(board, color, endgame) {
  const king = findKing(board, color);
  if (!king) return 0;
  const direction = color === "w" ? -1 : 1;
  let score = 0;
  const homeRow = color === "w" ? 7 : 0;
  const castled = king.row === homeRow && (king.col === 6 || king.col === 2);

  if (endgame) {
    const centreDistance = Math.abs(3.5 - king.row) + Math.abs(3.5 - king.col);
    return Math.round((7 - centreDistance) * 9);
  }

  if (castled) score += 32;
  else {
    const centreDistance = Math.abs(3.5 - king.row) + Math.abs(3.5 - king.col);
    score -= Math.round(Math.max(0, 5 - centreDistance) * 9);
  }

  const shieldRow = king.row + direction;
  if (shieldRow >= 0 && shieldRow < 8) {
    for (let col = Math.max(0, king.col - 1); col <= Math.min(7, king.col + 1); col += 1) {
      const pawn = board[shieldRow][col];
      if (pawn?.type === "p" && pawn.color === color) score += 7;
    }
  }
  return score;
}

export function evaluateWhite(game) {
  const board = game.board();
  const pawns = { w: Array(8).fill(0), b: Array(8).fill(0) };
  const pieceCounts = { w: { n: 0, b: 0 }, b: { n: 0, b: 0 } };
  let score = 0;
  let nonPawnMaterial = 0;
  let rooks = [];

  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece) continue;
      const sign = piece.color === "w" ? 1 : -1;
      const centre = 7 - (Math.abs(3.5 - row) + Math.abs(3.5 - col));
      let value = MATERIAL[piece.type] || 0;

      if (piece.type === "p") {
        pawns[piece.color][col] += 1;
        const advance = piece.color === "w" ? 6 - row : row - 1;
        value += advance * 8 + centre * 1.5;
        if (isPassedPawn(board, row, col, piece.color)) value += 8 + advance * advance * 2;
      } else if (piece.type === "n") {
        pieceCounts[piece.color].n += 1;
        nonPawnMaterial += MATERIAL.n;
        value += centre * 7;
      } else if (piece.type === "b") {
        pieceCounts[piece.color].b += 1;
        nonPawnMaterial += MATERIAL.b;
        value += centre * 4;
      } else if (piece.type === "r") {
        nonPawnMaterial += MATERIAL.r;
        rooks.push({ color: piece.color, file: col });
        if (row === (piece.color === "w" ? 1 : 6)) value += 12;
      } else if (piece.type === "q") {
        nonPawnMaterial += MATERIAL.q;
        value += centre * 1.5;
      }

      score += sign * value;
    }
  }

  const endgame = nonPawnMaterial <= 2600;
  if (pieceCounts.w.b >= 2) score += 28;
  if (pieceCounts.b.b >= 2) score -= 28;

  for (const rook of rooks) {
    const ownPawns = pawns[rook.color][rook.file];
    const enemyColor = rook.color === "w" ? "b" : "w";
    const enemyPawns = pawns[enemyColor][rook.file];
    const bonus = ownPawns === 0 ? (enemyPawns === 0 ? 24 : 12) : 0;
    score += (rook.color === "w" ? 1 : -1) * bonus;
  }

  for (const color of ["w", "b"]) {
    const sign = color === "w" ? 1 : -1;
    for (let file = 0; file < 8; file += 1) {
      if (pawns[color][file] > 1) score -= sign * (pawns[color][file] - 1) * 12;
    }
    score += sign * kingSafety(board, color, endgame);
  }

  return Math.round(score);
}

export function evaluateForTurn(game) {
  const score = evaluateWhite(game);
  return game.turn() === "w" ? score : -score;
}

export { MATERIAL };
