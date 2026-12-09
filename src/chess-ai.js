// Backwards-compatible entry point used by the KHELO UI and existing tests.
// The actual chess brain is split into focused modules under src/brain/.
export {
  chooseMove,
  evaluatePosition,
  getBrainInfo
} from "./brain/engine.js";
