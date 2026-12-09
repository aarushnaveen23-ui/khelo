# KHELO Brain

KHELO Brain is the chess opponent that runs on the local computer. It does not call a chat model, remote API, cloud function or online chess service.

## Source files

- src/brain/engine.js — public brain API, six strength levels and opponent move selection.
- src/brain/evaluation.js — material, piece activity, pawn structure, passed pawns, rook files, bishop pair and king safety.
- src/brain/opening-book.js — small bundled opening response book. Book moves are checked against the current legal moves before use.
- src/brain/move-order.js — searches forcing moves first: captures, promotions, checks and useful development moves.
- src/brain/search.js — negamax, alpha-beta pruning, quiescence search and a position transposition table.
- src/chess-ai.js — stable import path used by the app and tests.

## How a move is selected

1. The brain gets the legal move list from chess.js. It never creates a move that bypasses the rules library.
2. If the position matches a bundled opening-book entry, a matching legal book move may be selected.
3. Otherwise, the brain orders candidate moves to examine forcing moves earlier.
4. It searches the resulting positions with negamax and alpha-beta pruning.
5. At quiet search leaves, quiescence search follows captures and promotions so the evaluation is less likely to stop in the middle of a simple exchange.
6. A transposition table remembers previously evaluated positions during the current search.
7. The six training levels choose different search depths and different amounts of move variety.

## Evaluation

The evaluator uses piece values and positional terms. It rewards piece activity, central influence, passed pawns, bishop pairs, useful rook files and king safety. It also considers doubled pawns and king activity in simplified endgames.

The score is expressed from White's point of view. The search converts it to the side-to-move point of view before evaluating a node.

## Rules and legal moves

chess.js remains the authority for legal chess rules and game state. It handles legal move generation, check, checkmate, draw conditions, castling, en passant and promotion. The brain only chooses among legal moves returned by that library.

## Inspect the brain

Run this command from the project folder:

    npm run brain:info

It prints the local engine name, offline status, level count, search depth and included algorithms.

## Limits

KHELO Brain is a compact training engine, not a claim of grandmaster strength. Its search depth is intentionally capped to keep the desktop interface responsive. A stronger UCI engine can be selected in Settings if the user has one installed locally.
