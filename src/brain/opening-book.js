const BOOK = new Map([
  ["", ["e4", "d4", "Nf3", "c4"]],
  ["e4", ["e5", "c5", "c6", "e6", "d5"]],
  ["d4", ["d5", "Nf6"]],
  ["Nf3", ["d5", "Nf6"]],
  ["c4", ["e5", "Nf6"]],
  ["e4 e5", ["Nf3", "Nc3"]],
  ["e4 c5", ["Nf3", "Nc3"]],
  ["e4 e5 Nf3", ["Nc6", "Nf6"]],
  ["e4 c5 Nf3", ["d6", "Nc6"]],
  ["e4 e5 Nf3 Nc6", ["Bb5", "Bc4", "d4"]],
  ["e4 e5 Nf3 Nc6 Bb5", ["a6", "Nf6"]],
  ["d4 d5", ["c4", "Nf3"]],
  ["d4 Nf6", ["c4", "Nf3"]],
  ["d4 d5 c4", ["e6", "c6"]],
  ["d4 Nf6 c4", ["e6", "g6"]],
  ["e4 e5 Nf3 Nc6 Bc4", ["Nf6", "Bc5"]]
]);

export function chooseBookMove(game) {
  if (!game || game.isCheck()) return null;
  const history = game.history();
  const sequence = history.join(" ");
  const choices = BOOK.get(sequence);
  if (!choices?.length) return null;
  const legal = game.moves({ verbose: true });
  const candidates = legal.filter((move) => choices.includes(move.san));
  if (!candidates.length) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function getOpeningBookInfo() {
  return { positions: BOOK.size, notation: "SAN", bundled: true };
}
