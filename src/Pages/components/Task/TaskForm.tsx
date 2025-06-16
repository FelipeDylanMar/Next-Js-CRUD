/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { createTask, updateTask } from "../../../services/taskService";

interface TaskFormData {
  id?: string;
  title: string;
  description: string;
  status: "aberta" | "em_andamento" | "concluída";
}

export default function TaskForm({
  task,
  onSaved,
}: {
  task?: TaskFormData | null;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<TaskFormData>({
    title: "",
    description: "",
    status: "aberta",
  });

  useEffect(() => {
    if (task) setForm(task);
  }, [task]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Agora você pode usar form.id sem erro
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.id) {
      await updateTask(form.id, form);
    } else {
      await createTask(form);
    }
    onSaved();
    setForm({ title: "", description: "", status: "aberta" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-r from-indigo-100 to-indigo-50 rounded-lg p-6 shadow-lg max-w-full"
    >
      <h3 className="text-lg font-semibold mb-4 text-indigo-700">
        {form.id ? "Editar Tarefa" : "Nova Tarefa"}
      </h3>

      <label className="block mb-3">
        <span className="text-indigo-800 font-medium">Título</span>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Digite o título da tarefa"
          className="mt-1 block w-full rounded-md border border-indigo-300 px-3 py-2
            shadow-sm placeholder-indigo-400 focus:border-indigo-500 focus:ring
            focus:ring-indigo-200 focus:ring-opacity-50"
          required
        />
      </label>

      <label className="block mb-3">
        <span className="text-indigo-800 font-medium">Descrição</span>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Detalhes da tarefa"
          rows={3}
          className="mt-1 block w-full rounded-md border border-indigo-300 px-3 py-2
            shadow-sm placeholder-indigo-400 focus:border-indigo-500 focus:ring
            focus:ring-indigo-200 focus:ring-opacity-50 resize-none"
        />
      </label>

      <label className="block mb-4">
        <span className="text-indigo-800 font-medium">Status</span>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-indigo-300 px-3 py-2
            shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-200
            focus:ring-opacity-50"
        >
          <option value="aberta">Aberta</option>
          <option value="em_andamento">Em andamento</option>
          <option value="concluída">Concluída</option>
        </select>
      </label>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md
          hover:bg-indigo-700 transition-colors"
      >
        Salvar
      </button>
    </form>
  );
}
