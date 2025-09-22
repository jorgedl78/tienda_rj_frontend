export default function GarmentCard({ garment }) {
  return (
    <div className="bg-white p-4 shadow rounded hover:shadow-lg transition">
      <h2 className="font-bold text-lg">{garment.name}</h2>
      <p>Talla: {garment.size}</p>
      <p>Estado: {garment.state}</p>
      <p>Tipo: {garment.type}</p>
      <p>Proveedor: {garment.provider}</p>
    </div>
  );
}