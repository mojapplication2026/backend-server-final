export type Task = {
    title: string;
    description?: string;
    status: boolean;
    due_date: string;
};
export type InsertedTask = {
    task_id: number;
    title: string;
    description: string;
    status: boolean;
    due_date: string;
};
export type CustomError = {
    customErrStatusCode: number;
    customErrMsg: string;
};
//# sourceMappingURL=types.d.ts.map