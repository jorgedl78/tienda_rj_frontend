import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${apiUrl}/api/login`, {
        email: email,
        clave: clave,
      });

      const { usuario } = response.data;

      login(usuario);
      navigate("/garmetns");
    } catch (error) {
      alert("Error al iniciar sesión. Verifica tus credenciales.");
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-96 border border-violet-200"
      >
        <h2 className="text-3xl font-semibold mb-6 text-center text-violet-700">
          Iniciar sesión
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400"
        />

        <button
          type="submit"
          className="w-full bg-violet-600 text-white font-medium p-3 rounded-lg hover:bg-violet-700 transition-colors"
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}
