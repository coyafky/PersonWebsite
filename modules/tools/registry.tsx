import type { ReactElement } from "react";
import { CountdownTimer } from "@/components/tools/CountdownTimer";
import { MusicLibrary } from "@/components/tools/MusicLibrary";
import { PomodoroTimer } from "@/components/tools/PomodoroTimer";

export const TOOL_COMPONENTS: Record<string, () => ReactElement> = {
  pomodoro: PomodoroTimer,
  countdown: CountdownTimer,
  music: MusicLibrary,
};
