export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <div className="p-6 text-xl font-bold border-b">Dashboard</div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li><a href="#" className="block p-3 rounded-lg hover:bg-gray-200 transition">Painel Inicial</a></li>
          <li><a href="#" className="block p-3 rounded-lg hover:bg-gray-200 transition">Relatórios</a></li>
          <li><a href="#" className="block p-3 rounded-lg hover:bg-gray-200 transition">Configurações</a></li>
        </ul>
      </nav>
    </aside>
  );
}
