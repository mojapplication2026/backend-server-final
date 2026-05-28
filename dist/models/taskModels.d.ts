import { InsertedTask, Task } from "../types";
export declare const fetchCurrentTasks: () => Promise<InsertedTask[]>;
export declare const fetchTaskById: (task_id: string) => Promise<InsertedTask>;
export declare const createNewTask: (task: Task) => Promise<any>;
export declare const amendExistingTaskStatus: (task_id: string, newStatus: boolean) => Promise<InsertedTask>;
export declare const removeTaskById: (task_id: string) => Promise<void>;
//# sourceMappingURL=taskModels.d.ts.map