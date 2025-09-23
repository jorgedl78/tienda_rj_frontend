// src/components/GarmentFilters.jsx
import React from "react";

export default function GarmentFilters({ filters, setFilters, tallas, estados, tipos, proveedores }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
      <input
        type="text"
        placeholder="Buscar por nombre"
        value={filters.descripcion}
        onChange={(e) => setFilters({ ...filters, descripcion: e.target.value })}
        className="border rounded px-2 py-1"
      />
      <select
        value={filters.tallas}
        onChange={(e) => setFilters({ ...filters, talla: e.target.value })}
        className="border rounded px-2 py-1"
      >
        <option value="">Talla</option>
        {tallas.map((e) => (
          <option key={e.id_Talla} value={e.Talla}>{e.Talla}</option>
        ))}
      </select>
      <select
        value={filters.estado}
        onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
        className="border rounded px-2 py-1"
      >
        <option value="">Estado</option>
        {estados.map((e) => (
            <option key={e.id_estado} value={e.nombre}>{e.nombre}</option>
        ))}
      </select>
      <select
        value={filters.tipo}
        onChange={(e) => setFilters({ ...filters, tipo: e.target.value })}
        className="border rounded px-2 py-1"
      >
        <option value="">Tipo</option>
        {tipos.map((t) => (
              <option key={t.id_tipo} value={t.nombre}>{t.nombre}</option>
        ))}
      </select>
      <select
        value={filters.proveedor}
        onChange={(e) => setFilters({ ...filters, proveedor: e.target.value })}
        className="border rounded px-2 py-1"
      >
        <option value="">Proveedor</option>
        {proveedores.map((p) => (
            <option key={p.id_proveedor} value={p.nombre}>{p.id_proveedor + '-' + p.nombre}</option>
        ))}
      </select>
    </div>
  );
}
