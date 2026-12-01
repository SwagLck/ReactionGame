import { TOTAL } from "./constants";

export function pickNewTile(current) {
  let next;
  do {
    next = Math.floor(Math.random() * TOTAL);
  } while (next === current);
  return next;
}