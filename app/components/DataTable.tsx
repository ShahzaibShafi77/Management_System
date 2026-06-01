import React from 'react';
import { TableProps } from '@/types';

const DataTable: React.FC<TableProps> = ({ title, headers, data }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-white">
        <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">{title}</h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
          + Add New
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              {headers.map((h) => (
                <th key={h} className="p-4 text-xs font-black text-slate-400 uppercase tracking-widest">{h}</th>
              ))}
              <th className="p-4 text-right text-xs font-black text-slate-400 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-blue-50/20 transition-colors group">
                {Object.values(row).map((val: any, j) => (
                  <td key={j} className="p-4 text-sm text-slate-600 font-semibold">{val}</td>
                ))}
                <td className="p-4 text-right">
                  <button className="text-blue-500 hover:text-blue-700 font-bold mr-3 text-xs">EDIT</button>
                  <button className="text-red-400 hover:text-red-600 font-bold text-xs">DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;