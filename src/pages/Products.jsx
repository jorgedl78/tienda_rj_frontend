import ProductCard from "../components/GarmentCard";

const mockProducts = [
  { id: 1, name: "Remera", price: 2500, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Pantalón", price: 4800, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Zapatillas", price: 10500, image: "https://via.placeholder.com/150" },
];

export default function Products() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Productos</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
