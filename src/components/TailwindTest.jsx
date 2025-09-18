export default function TailwindTest() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          🚀 Tailwind Test
        </h1>

        <p className="text-gray-700 text-center mb-4">
          Si ves <span className="text-red-500 font-semibold">colores</span>, 
          <span className="text-green-500 font-semibold"> tamaños</span> 
          y <span className="text-purple-500 font-semibold">estilos</span>, 
          ¡Tailwind está funcionando!
        </p>

        <div className="flex flex-col gap-4">
          <button className="bg-blue-500 text-white font-medium py-2 px-4 rounded-lg shadow hover:bg-blue-600 transition">
            Botón Azul
          </button>
          <button className="bg-green-500 text-white font-medium py-2 px-4 rounded-lg shadow hover:bg-green-600 transition">
            Botón Verde
          </button>
          <button className="bg-red-500 text-white font-medium py-2 px-4 rounded-lg shadow hover:bg-red-600 transition">
            Botón Rojo
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-center">
          <div className="bg-yellow-200 p-3 rounded-lg">Amarillo</div>
          <div className="bg-pink-200 p-3 rounded-lg">Rosa</div>
          <div className="bg-indigo-200 p-3 rounded-lg">Índigo</div>
          <div className="bg-teal-200 p-3 rounded-lg">Turquesa</div>
        </div>

        <p className="mt-6 text-sm text-gray-500 text-center">
          Prueba también achicar la ventana 👉 
          <span className="hidden sm:inline text-blue-500"> soy visible en sm+</span>
          <span className="hidden md:inline text-green-500"> soy visible en md+</span>
          <span className="hidden lg:inline text-red-500"> soy visible en lg+</span>
        </p>
      </div>
    </div>
  );
}
