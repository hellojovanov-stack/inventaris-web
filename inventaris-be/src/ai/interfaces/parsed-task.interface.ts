export type TaskPriority = 'low' | 'medium' | 'high';

export interface ParsedTask {
  title: string;
  description?: string;
  dueDate?: string;
  priority: TaskPriority;
}