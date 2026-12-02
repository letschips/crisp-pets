// What the pet's panel shows, from the Crisp Focus snapshot, Pulse's today state and the commands that
// exist right now. Pure, so the wording and the button choice can be tested without Obsidian.
import { t } from "./i18n";
import { PulseToday } from "./pulse";

export interface FocusSnapshot {
  status?: string; // idle | running | paused
  remainingMs?: number;
  plannedMs?: number;
  kind?: string | null; // focus | break
  active?: boolean; // a pomodoro cycle is in progress
  waiting?: boolean; // between pomodoro rounds
  round?: number;
  todayCount?: number;
  goal?: number;
  entitled?: boolean;
  task?: { source?: string; id?: string; title?: string } | null;
}

export interface PanelAction {
  label: string;
  icon: string;
  command: string;
}

export interface FocusCard {
  tone: "focus" | "break" | "paused" | "idle";
  label: string;
  time?: string; // mm:ss left, only while a session exists
  progress?: number; // 0..1 elapsed
  task?: string;
  caption?: string;
  primary?: PanelAction; // the one obvious next step
  secondary: PanelAction[]; // icon-only
}

export interface StatTile {
  value: string;
  label: string;
  command?: string;
  attention?: boolean; // e.g. memos still waiting
}

export interface PanelModel {
  name: string;
  focus: FocusCard | null;
  stats: StatTile[];
  shortcuts: PanelAction[];
  hint: string;
}

export function clock(ms: number | undefined): string {
  const total = Math.max(0, Math.ceil((ms ?? 0) / 1000));
  const minutes = Math.floor(total / 60);
  return `${String(minutes).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function progress(snapshot: FocusSnapshot): number | undefined {
  if (!snapshot.plannedMs || snapshot.remainingMs === undefined) return undefined;
  return Math.min(1, Math.max(0, 1 - snapshot.remainingMs / snapshot.plannedMs));
}

export function focusCard(snapshot: FocusSnapshot | null, has: (command: string) => boolean): FocusCard | null {
  if (!snapshot) return null;
  const action = (label: string, icon: string, command: string): PanelAction | undefined =>
    has(command) ? { label, icon, command } : undefined;
  const list = (...actions: (PanelAction | undefined)[]) => actions.filter((a): a is PanelAction => !!a);
  const task = snapshot.task?.title?.trim() || undefined;
  const today = t(
    `今天 ${snapshot.todayCount ?? 0}${snapshot.goal ? ` / ${snapshot.goal}` : ""} 个番茄`,
    `Today: ${snapshot.todayCount ?? 0}${snapshot.goal ? ` / ${snapshot.goal}` : ""} pomodoros`,
  );
  const isBreak = snapshot.kind === "break";

  if (snapshot.status === "running" || snapshot.status === "paused") {
    const paused = snapshot.status === "paused";
    return {
      tone: paused ? "paused" : isBreak ? "break" : "focus",
      label: paused ? t("已暂停", "Paused") : isBreak ? t("休息中", "On break") : t("专注中", "Focusing"),
      time: clock(snapshot.remainingMs),
      progress: progress(snapshot),
      task: isBreak ? undefined : task,
      caption: isBreak ? today : undefined,
      primary: isBreak && !paused ? action(t("跳过休息", "Skip break"), "skip-forward", "crisp-focus:skip-pomodoro-break") : undefined,
      secondary:
        isBreak && !paused
          ? []
          : list(
              paused
                ? action(t("继续", "Resume"), "play", "crisp-focus:pause-resume-focus-session")
                : action(t("暂停", "Pause"), "pause", "crisp-focus:pause-resume-focus-session"),
              action(t("结束", "Stop"), "square", "crisp-focus:stop-focus-session"),
            ),
    };
  }
  if (snapshot.waiting) {
    return {
      tone: "idle",
      label: t(`第 ${snapshot.round ?? 1} 个番茄`, `Pomodoro ${snapshot.round ?? 1}`),
      caption: today,
      primary: action(t("开始下一个", "Start next"), "play", "crisp-focus:start-pomodoro"),
      secondary: [],
    };
  }
  return {
    tone: "idle",
    label: t("专注", "Focus"),
    caption: today,
    // Focus sessions and pomodoros both need a Focus licence (Focus 1.9.2+); unlicensed users
    // get the pomodoro panel, which leads to activation.
    primary: snapshot.entitled
      ? action(t("开始番茄", "Start pomodoro"), "play", "crisp-focus:start-pomodoro")
      : action(t("打开番茄钟", "Open pomodoro"), "timer", "crisp-focus:open-pomodoro"),
    secondary: [],
  };
}

export function pulseTiles(today: PulseToday | null, has: (command: string) => boolean): StatTile[] {
  if (!today) return [];
  const open = (command: string) => (has(command) ? command : undefined);
  const pending = today.memos?.pending;
  return [
    { value: String(Math.round(today.score)), label: t("今日贡献", "Today's score"), command: open("crisp-pulse:open-crisp-pulse-view") },
    { value: String(today.streak), label: t("连续天数", "Day streak"), command: open("crisp-pulse:open-crisp-pulse-view") },
    {
      value: pending === undefined ? "—" : String(pending),
      label: t("待处理速记", "Memos to process"),
      command: open("crisp-pulse:open-memo-view"),
      attention: (pending ?? 0) > 0,
    },
  ];
}

export function shortcuts(has: (command: string) => boolean): PanelAction[] {
  return [
    { label: t("记速记", "Quick memo"), icon: "pencil-line", command: "crisp-pulse:quick-memo" },
    { label: t("看板", "Dashboard"), icon: "activity", command: "crisp-pulse:open-crisp-pulse-view" },
    { label: t("任务", "Tasks"), icon: "list-checks", command: "crisp-tempo:open-tempo-view" },
    { label: t("新建任务", "New task"), icon: "plus", command: "crisp-tempo:quick-add-task" },
  ].filter((action) => has(action.command));
}
