// src/components/GarmentTable.jsx
import React from "react";

function GarmentTable({ garments, onEdit }) {
  return (
    <table className="w-full border border-gray-300 text-sm">
      <thead className="bg-gray-100">
        <tr>
          <th className="border px-4 py-2">Descripción</th>
          <th className="border px-4 py-2">Talla</th>
          <th className="border px-4 py-2">Estado</th>
          <th className="border px-4 py-2">Tipo</th>
          <th className="border px-4 py-2">Proveedor</th>
          <th className="text-left px-2 py-1">Precio</th>
          <th className="border px-4 py-2">Cambiar</th>
        </tr>
      </thead>
      <tbody>
        {garments.map((garment, index) => (
          <tr key={index} className="hover:bg-gray-50">
            <td className="border px-4 py-2">{garment.descripcion}</td>
            <td className="border px-4 py-2">{garment.talla}</td>
            <td className="border px-4 py-2">{garment.estado}</td>
            <td className="border px-4 py-2">{garment.tipo}</td>
            <td className="border px-4 py-2">{garment.proveedor}</td>
            <td className="border px-4 py-2">{garment.precio_sugerido}</td>
            <td className="border px-4 py-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(garment)}
                  className="px-2 py-1 bg-yellow-400 text-black rounded hover:bg-yellow-500">
                  Editar
                </button>
               </div>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default GarmentTable;
