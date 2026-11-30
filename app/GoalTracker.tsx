import { hasCrate, type Puzzle } from "../core/mod.ts";

// A view: how many goals hold a crate, counted fresh from the puzzle on every
// render, so it can never disagree with the board.
export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;
  const filled = goals.filter((goal) => hasCrate(puzzle, goal)).length;
  return <p className="goals">Goals filled: {filled} of {goals.length}</p>;
}
