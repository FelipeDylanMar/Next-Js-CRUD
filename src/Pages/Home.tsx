import React, { useState } from "react";

const UploadCloudIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 15a4 4 0 01.88-7.904 5.002 5.002 0 0110.04 0A4.002 4.002 0 0121 15H3z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12v9m-4-4l4-4 4 4" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.4 15a7.972 7.972 0 00.6-3 7.972 7.972 0 00-.6-3l2.1-1.7-2-3.5-2.5 1a7.9 7.9 0 00-2.5-1.4L14 2h-4l-.5 2.4a7.9 7.9 0 00-2.5 1.4l-2.5-1-2 3.5 2.1 1.7a7.972 7.972 0 000 6l-2.1 1.7 2 3.5 2.5-1a7.9 7.9 0 002.5 1.4L10 22h4l.5-2.4a7.9 7.9 0 002.5-1.4l2.5 1 2-3.5-2.1-1.7z"
    />
  </svg>
);

const HistoryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m-9-3a9 9 0 1111.996 8.083M3 3v5h5"
    />
  </svg>
);

const BarChartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6m4 6v-10m4 10v-4" />
  </svg>
);

export default function Dashboard() {
  const [image, setImage] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:block">
        <div className="p-6 text-xl font-bold border-b">Dashboard</div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="block p-3 rounded-lg hover:bg-gray-200 transition"
              >
                Painel Inicial
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block p-3 rounded-lg hover:bg-gray-200 transition"
              >
                Relatórios
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block p-3 rounded-lg hover:bg-gray-200 transition"
              >
                Configurações
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            SaaS de Visão Computacional para Indústrias
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Usuário</span>
            <div className="w-10 h-10 rounded-full bg-gray-300" />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 space-y-6 overflow-auto">
          {/* Upload Section */}
          <div className="flex flex-col items-center space-y-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
              id="upload-input"
            />
            <label
              htmlFor="upload-input"
              className="cursor-pointer inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              <UploadCloudIcon />
              Upload de Imagem
            </label>
            {image && (
              <img
                src={image}
                alt="Preview"
                className="max-w-md rounded shadow"
              />
            )}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow p-6 space-y-2">
              <h2 className="text-lg font-semibold">Análise da Imagem</h2>
              <p>
                <strong>Defeitos Detectados:</strong> 2
              </p>
              <p>
                <strong>Total de Itens:</strong> 51
              </p>
              <p>
                <strong>Linha de Produção:</strong> Linha A
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 space-y-2">
              <h2 className="text-lg font-semibold">Resultados da Análise</h2>
              <ul className="list-disc list-inside">
                <li>Risco na superfície</li>
                <li>Peça desalinhada</li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2">
            <button className="flex items-center gap-1 px-4 py-2 border border-gray-400 rounded hover:bg-gray-200 transition text-gray-700">
              <BarChartIcon /> Dashboard
            </button>
            <button className="flex items-center gap-1 px-4 py-2 border border-gray-400 rounded hover:bg-gray-200 transition text-gray-700">
              <HistoryIcon /> Histórico
            </button>
            <button className="flex items-center gap-1 px-4 py-2 border border-gray-400 rounded hover:bg-gray-200 transition text-gray-700">
              <SettingsIcon /> Configurações
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
