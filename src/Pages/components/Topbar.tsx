export default function Topbar() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">SaaS de Visão Computacional para Indústrias</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">Usuário</span>
        <div className="w-10 h-10 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}
