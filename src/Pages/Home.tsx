import { useState, useEffect } from "react";
import ActionButtons from "./components/ActionButtons";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import TaskForm from "./components/Task/TaskForm";
import TaskList from "./components/Task/TaskList";
import { getTasks, deleteTask } from "../services/taskService";

interface Task {
  id: string;
  title: string;
  description: string;
  status: "aberta" | "em_andamento" | "concluída";
}

export default function Dashboard() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [image, setImage] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [refreshTasks, setRefreshTasks] = useState(false);

  useEffect(() => {
    getTasks().then(setTasks);
  }, [refreshTasks]);

  const handleTaskSaved = () => {
    setSelectedTask(null);
    setRefreshTasks((prev) => !prev);
  };

  const handleDeleteTask = async (id: string) => {
    await deleteTask(id);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 p-6 space-y-6 overflow-auto max-w-7xl mx-auto">

          {image && (
            <img
              src={image}
              alt="Preview"
              className="max-w-md rounded shadow"
            />
          )}

          <section className="mt-8 bg-white rounded shadow p-6 space-y-6 max-w-4xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Gerenciamento de Tarefas</h2>

            <TaskForm
              task={selectedTask}
              onSaved={handleTaskSaved}
            />

            <TaskList
              tasks={tasks}
              onEdit={(task) => setSelectedTask(task)}
              onDelete={handleDeleteTask}
            />
          </section>

          <ActionButtons />
        </main>
      </div>
    </div>
  );
}
