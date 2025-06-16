/* eslint-disable @typescript-eslint/no-explicit-any */

interface Task {
  id: string;
  title: string;
  description: string;
  status: "aberta" | "em_andamento" | "concluída";
}


interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {

  return (
    <div className="space-y-4 max-h-[400px] overflow-auto">
      {tasks.length === 0 && (
        <p className="text-center text-gray-500 italic">Nenhuma tarefa cadastrada</p>
      )}

      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-4 bg-white rounded-lg shadow flex justify-between items-center
            hover:shadow-lg transition-shadow"
        >
          <div>
            <h3 className="font-semibold text-indigo-700">{task.title}</h3>
            <p className="text-gray-600 text-sm">{task.description}</p>
            <span
              className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-semibold
              ${
                task.status === "aberta"
                  ? "bg-green-100 text-green-800"
                  : task.status === "em_andamento"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              {task.status.replace("_", " ").toUpperCase()}
            </span>
          </div>

          <div className="space-x-3 flex-shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="text-indigo-600 font-semibold hover:text-indigo-800"
              aria-label={`Editar tarefa ${task.title}`}
            >
              Editar
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-600 font-semibold hover:text-red-800"
              aria-label={`Excluir tarefa ${task.title}`}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
