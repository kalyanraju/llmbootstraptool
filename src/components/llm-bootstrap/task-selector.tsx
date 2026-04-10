'use client';

import { Card } from '@/components/ui/card';
import { taskTypes, TaskType } from '@/lib/llm-data';
import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

interface TaskSelectorProps {
  selectedTask: TaskType | null;
  onTaskSelect: (task: TaskType) => void;
}

export function TaskSelector({ selectedTask, onTaskSelect }: TaskSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {taskTypes.map((task) => (
        <Card
          key={task.id}
          className={cn(
            "cursor-pointer transition-all duration-200 p-4 hover:shadow-md",
            selectedTask?.id === task.id
              ? "ring-2 ring-primary border-primary bg-primary/5"
              : "hover:border-primary/50"
          )}
          onClick={() => onTaskSelect(task)}
        >
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-2xl">{task.icon}</span>
            <div className="font-medium text-sm">{task.name}</div>
            {selectedTask?.id === task.id && (
              <CheckCircle className="h-4 w-4 text-primary" />
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
