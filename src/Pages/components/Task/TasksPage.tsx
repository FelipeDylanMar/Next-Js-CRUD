import { useState, useEffect } from "react";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { getTasks, deleteTask } from "../../../services/taskService";

interface Task {
  id: string;
  title: string;
  description: string;
  status: "aberta" | "em_andamento" | "concluída";
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const handleSaved = () => {
    getTasks().then(setTasks);
    setSelectedTask(null);
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      <TaskForm task={selectedTask} onSaved={handleSaved} />
      <TaskList
        tasks={tasks}
        onEdit={(task) => setSelectedTask(task)}
        onDelete={handleDelete}
      />
    </div>
  );
}
