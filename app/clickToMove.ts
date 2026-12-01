import type { Direction, Position } from "../core/mod.ts";
import type { Controller } from "./controllers.ts";

/** The direction from one tile to a neighbor, or undefined if not a neighbor. */
function directionToward(from: Position, to: Position): Direction | undefined {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 0 && dy === -1) return "up";
  if (dx === 0 && dy === 1) return "down";
  if (dx === -1 && dy === 0) return "left";
  if (dx === 1 && dy === 0) return "right";
  return undefined;
}

// A controller for mice and touch screens: clicking a tile next to the player
// steps (or pushes) toward it.
export const clickToMove: Controller = {
  label: "Click a neighboring tile",
  attach(session, board) {
    return board.onTileClick((at) => {
      const { player } = session.getState().puzzle;
      const direction = directionToward(player, at);
      if (direction) session.dispatch({ kind: "move", direction });
    });
  },
};
