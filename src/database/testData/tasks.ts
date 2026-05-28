import { Task } from "../../types";
import { formatISO } from "date-fns";

export const tasks: Task[] = [
  {
    title: "Build Backend Server",
    status: true,
    description: "Complete the backend for the MOJ 2026 developer application.",
    due_date: formatISO(new Date(2026, 4, 28, 23, 59, 0)),
  },
  {
    title: "Build Frontend UI",
    status: true,
    description:
      "Complete the frontend for the MOJ 2026 developer application.",
    due_date: formatISO(new Date(2026, 4, 28, 23, 59, 0)),
  },
];
