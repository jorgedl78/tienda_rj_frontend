import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        {user ? (
          <p className="text-lg">Bienvenido, {user.nombre} ({user.rol})</p>
        ) : (
          <p className="text-lg">No hay usuario logueado</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
