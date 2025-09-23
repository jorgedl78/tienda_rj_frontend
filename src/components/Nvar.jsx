import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">Romeos y Julietas</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Salir</Link>
        <Link to="/garmetns" className="hover:underline">Prendas</Link>
      {/*  <Link to="/cart" className="hover:underline">Pagos</Link>
         <Link to="/TailwindTest" className="hover:underline">Informes</Link>
      */}
      </div>
    </nav>
  );
}
