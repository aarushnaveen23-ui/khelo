import test from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { chooseMove, evaluatePosition, getBrainInfo } from "../src/chess-ai.js";

test("starting position has twenty legal moves", () => {
  const game = new Chess();
  assert.equal(game.moves().length, 20);
});

test("built-in brain returns a legal opening move without changing the game", () => {
  const game = new Chess();
  const move = chooseMove(game, { level: 1, style: "gentle" });
  assert.ok(move);
  assert.ok(game.moves({ verbose: true }).some((candidate) =>
    candidate.from === move.from && candidate.to === move.to
  ));
  assert.equal(game.history().length, 0);
});

test("brain evaluates the balanced starting position near zero", () => {
  const game = new Chess();
  assert.ok(Math.abs(evaluatePosition(game)) <= 1);
});

test("opening book returns a legal response after 1.e4", () => {
  const game = new Chess();
  game.move("e4");
  const move = chooseMove(game, { level: 6, style: "strong" });
  assert.ok(move);
  assert.ok(game.moves({ verbose: true }).some((candidate) =>
    candidate.from === move.from && candidate.to === move.to
  ));
  assert.equal(game.history().length, 1);
});

test("brain can calculate a legal move from a middle-game position", () => {
  const game = new Chess();
  for (const move of ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6"]) game.move(move);
  const move = chooseMove(game, { level: 3, style: "strong" });
  assert.ok(move);
  assert.ok(game.moves({ verbose: true }).some((candidate) =>
    candidate.from === move.from && candidate.to === move.to
  ));
  assert.equal(game.history().length, 8);
});

test("brain metadata describes the offline engine and its levels", () => {
  const info = getBrainInfo();
  assert.equal(info.name, "KHELO Brain");
  assert.equal(info.offline, true);
  assert.equal(info.levels, 6);
});

test("a normal move changes the side to move", () => {
  const game = new Chess();
  game.move({ from: "e2", to: "e4" });
  assert.equal(game.turn(), "b");
  assert.equal(game.moves().length, 20);
});

test("checkmate is detected and brain returns no move", () => {
  const game = new Chess();
  for (const move of ["f3", "e5", "g4", "Qh4#"]) game.move(move);
  assert.equal(game.isCheckmate(), true);
  assert.equal(game.isGameOver(), true);
  assert.equal(chooseMove(game, { level: 6 }), null);
});
