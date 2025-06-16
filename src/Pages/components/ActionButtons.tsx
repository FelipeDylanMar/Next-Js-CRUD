import { BarChartIcon } from "./icons/BarChartIcon";
import { HistoryIcon } from "./icons/HistoryIcon";
import { SettingsIcon } from "./icons/SettingsIcon";


export default function ActionButtons() {
  return (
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
  );
}
