/**
 * "From a blank screen to an app that runs" (homepage, after "What happens in a class").
 * ---------------------------------------------------------------------------------------
 * A scroll scene: a small project goes through the three beats every module follows (theory,
 * practice, project) while its code types out on one side and the app takes shape on the other.
 *
 * It is an illustration, drawn for this page, and says so under the figure. Don't present it
 * as a real student's work, and don't put numbers in it (no counts, scores or results).
 */

export type CodeKind = "kw" | "fn" | "str" | "tag" | "cm" | "txt";
export type CodeToken = [text: string, kind: CodeKind];

export const buildScene = {
  note: "one module, start to finish",
  title: "From a blank screen to an app that runs.",
  intro: "Every module has the same shape: the idea first, then you write it yourself, then you finish with something that runs. Scroll to watch one small project go through it.",
  figure: "A small module project, drawn for this page. It isn't a student's real work.",
  /** Read by screen readers in place of the moving picture. */
  summary: "A small study planner app being built: a plan in plain words, then the code that makes it, then the finished app with its tasks ticked off.",
  phases: [
    { name: "Theory", line: "The idea first, on the board, with a small example you can see working." },
    { name: "Practice", line: "Then you write it yourself, laptop open, with a mentor walking the room." },
    { name: "Project", line: "It ends with something that runs, and you show it to the batch." },
  ],
  /** The planner app's tasks (the first three get ticked off at the end) and the one "added" last. */
  tasks: ["Revise arrays", "Loops practice set", "Push project to GitHub"],
  added: "Show it at demo day",
  file: "Planner.jsx",
  app: { title: "Study planner", chip: "Today", add: "Add task", url: "localhost:3000", live: "Running" },
  /** How many lines at the top are the plain-words plan (typed during "Theory"). */
  commentLines: 3,
  /**
   * Which code lines build which part of the app, so each part fills in once its line is typed.
   * Keep every code line to about 32 characters, so none runs past the window on a small phone.
   */
  marks: { card: 9, rows: 10, add: 11 },
  code: [
    [["// The idea: tasks live in state,", "cm"]],
    [["// one row per task, and you can", "cm"]],
    [["// add a new one.", "cm"]],
    [],
    [
      ["function ", "kw"],
      ["Planner", "fn"],
      ["() {", "txt"],
    ],
    [
      ["  const ", "kw"],
      ["[tasks, setTasks] =", "txt"],
    ],
    [
      ["    ", "txt"],
      ["useState", "fn"],
      ["(starter);", "txt"],
    ],
    [],
    [
      ["  return ", "kw"],
      ["(", "txt"],
    ],
    [
      ["    <", "txt"],
      ["Card ", "tag"],
      ["title=", "txt"],
      ['"Study planner"', "str"],
      [">", "txt"],
    ],
    [
      ["      {tasks.map(", "txt"],
      ["showRow", "fn"],
      [")}", "txt"],
    ],
    [
      ["      <", "txt"],
      ["AddTask ", "tag"],
      ["onAdd=", "txt"],
      ["{addTask} />", "txt"],
    ],
    [
      ["    </", "txt"],
      ["Card", "tag"],
      [">", "txt"],
    ],
    [["  );", "txt"]],
    [["}", "txt"]],
  ] as CodeToken[][],
};
