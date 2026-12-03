import { ballAnswers } from "@/content/crystal-ball";
import { secureInt } from "../random";

export function askBall(rand: (max: number) => number = secureInt): number {
  return rand(ballAnswers.length);
}
