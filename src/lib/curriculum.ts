import { CURRICULUM_DAYS } from "./curriculum-days";
import type { CurriculumDay } from "./types";

export {
  AFH_SERVICE_LINES,
  CURRICULUM_DAYS,
  ELEVEN_AGENTS,
  POST_PROGRAM,
  PROGRAM_OVERVIEW,
} from "./curriculum-days";

export function getDay(day: number): CurriculumDay | undefined {
  return CURRICULUM_DAYS.find((d) => d.day === day);
}
