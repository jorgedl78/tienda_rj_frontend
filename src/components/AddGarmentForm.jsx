import { useState } from "react";

export default function AddGarmentForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", size: "", state: "", type: "", provider: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ name: "", size: "", state: "", type: "", provider: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 grid gap-2 sm:grid-cols-2 md:grid-cols-5">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" className="border p-2 rounded" required />
      <input name="size" value={form.size} onChange={handleChange} placeholder="Talla" className="border p-2 rounded" required />
      <input name="state" value={form.state} onChange={handleChange} placeholder="Estado" className="border p-2 rounded" required />
      <input name="type" value={form.type} onChange={handleChange} placeholder="Tipo" className="border p-2 rounded" required />
      <input name="provider" value={form.provider} onChange={handleChange} placeholder="Proveedor" className="border p-2 rounded" required />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 col-span-full">Agregar</button>
    </form>
  );
}
