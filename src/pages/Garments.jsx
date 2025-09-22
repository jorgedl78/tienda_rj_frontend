//Este componente se encarga de presentar la tabla con todas las prendas
//Llama al componente que activa los filtros
//Y le pasa por props las prendas ya filtradas al componente que arma la tabla
import React, { useState, useEffect } from "react";
import GarmentTable from "../components/GarmentTable";
import GarmentFilters from "../components/GarmentFilters";
import axios from "axios";


export default function Garments() {

  const [filters, setFilters] = useState({
    descripcion: "",
    talla: "",
    estado: "",
    tipo: "",
    proveedor: "",
  });

  // estos estados se utilizan para cargar los select en el formulario de alta de prendas
  const [garments, setGarments] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("crear"); // "crear" | "editar"
  const [currentGarment, setCurrentGarment] = useState(null); // prenda que estamos editando
  const [tallas, setTallas] = useState([]);
  const [estados, setEstados] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);



  // Estado del formulario
  const [form, setForm] = useState({
    descripcion: "",
    talla: "",
    idEstado: "",
    idTipo: "",
    idProveedor: "",
    precio_sugerido: "",
    idUbicacion: ""
  });

  const findIdByName = (arr, name, idField, nameField) => {
    if (!name) return "";
    const match = arr.find(item => String(item[nameField]).toLowerCase() === String(name).toLowerCase());
    return match ? String(match[idField]) : "";
  };

  //setea todos los campos del form vacios y abre el form modal con estado de "agregar"
  const handleAdd = () => {
    setModalMode("agregar");           // 🔹 asegurarse de resetear el modo
    setCurrentGarment(null);           // 🔹 no hay prenda actual
    setForm({
      descripcion: "",
      talla: "",
      idEstado: "",
      idTipo: "",
      idProveedor: "",
      precio_sugerido: "",
      idUbicacion: ""
    });
    setModalOpen(true);                // 🔹 abrir modal
  };
  
  //setea garment(la prenda actual) y abre el form modal para editarla
  const handleEdit = (garment) => {
    //console.log("Cuando edito -> garment:", garment);
    setModalMode("editar");
    setCurrentGarment(garment);
  
    // Mapear de nombre a id
    const idEstado = findIdByName(estados, garment.estado, "id_estado", "nombre");
    const idTipo = findIdByName(tipos, garment.tipo, "id_tipo", "nombre");
    const idProveedor = findIdByName(proveedores, garment.proveedor, "id_proveedor", "nombre");
    const idUbicacion = findIdByName(ubicaciones, garment.ubicacion, "id_ubicacion", "ubicacion");
    const tallaId = findIdByName(tallas, garment.talla, "id_Talla", "Talla");
  
    setForm({
      descripcion: garment.descripcion ?? "",
      talla: tallaId,
      idEstado,
      idTipo,
      idProveedor,
      precio_sugerido: garment.precio_sugerido ?? "",
      idUbicacion,
    });
  
    setModalOpen(true);
  };
  

  useEffect(() => {
    fetch("http://localhost:3000/api/prendas")
      .then((res) => res.json())
      .then((data) => {
        //console.log("Prendas recibidas del backend:", data); // 👈 aquí
        setGarments(data);
      })
      .catch((err) => console.error("Error al cargar prendas:", err));
  }, []);


  useEffect(() => {
    const fetchTallas = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/tablas/tallas"); // ajusta la URL según tu backend
        setTallas(response.data);
      } catch (error) {
        console.error("Error al traer tallas:", error);
      }
    };
  
    fetchTallas();
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/api/tablas/estados") // tu endpoint real
      .then((res) => res.json())
      .then((data) => setEstados(data))
      .catch((err) => console.error("Error cargando estados:", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/api/tablas/tipos") // tu endpoint real
      .then((res) => res.json())
      .then((data) => setTipos(data))
      .catch((err) => console.error("Error cargando tipos:", err));
  }, []);
  
  useEffect(() => {
    fetch("http://localhost:3000/api/proveedores") // tu endpoint real
      .then((res) => res.json())
      .then((data) => setProveedores(data))
      .catch((err) => console.error("Error cargando proveedores:", err));
  }, []);
  
  useEffect(() => {
    fetch("http://localhost:3000/api/tablas/ubicaciones") // tu endpoint real
      .then((res) => res.json())
      .then((data) => setUbicaciones(data))
      .catch((err) => console.error("Error cargando ubicaciones:", err));
  }, []);

  // Función para manejar cambios de los inputs/selects
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Función submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {

      if(modalMode === "agregar"){

          const response = await fetch("http://localhost:3000/api/prendas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          });

          //console.log("Datos del formulario a agregar:", form);
      
          if (!response.ok) {
            throw new Error("Error al guardar la prenda");
          }
      
          const nuevaPrenda = await response.json();
          //console.log(nuevaPrenda);
      
          // 🔹 Actualizar la tabla sin tener que recargar todo
          setGarments([...garments, nuevaPrenda]);
        }
        else if (modalMode === "editar") {
        // PUT -> actualizar prenda existente
        const response = await fetch(`http://localhost:3000/api/prendas/${currentGarment.id_prenda}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        //console.log(response.json());
       //if (!response.ok) throw new Error("Error al actualizar prenda");
        const prendaActualizada = await response.json();
        //console.log("Prenda actualizada:", JSON.stringify(prendaActualizada, null, 2));
        setGarments(garments.map(g => g.id_prenda === currentGarment.id_prenda ? prendaActualizada[0] : g));
      }

      // 🔹 Cerrar el modal y resetear el form
      setModalOpen(false);
      setForm({
        descripcion: "",
        talla: "",
        idEstado: "",
        idTipo: "",
        idProveedor: "",
        precio_sugerido: "",
        idUbicacion: ""
        
      });
    } catch (error) {
      console.error(error);
      alert("No se pudo guardar la prenda");
    }
  };
  

  // Filtrado dinámico
  const prendasFiltradas = garments?.filter((g) =>
    (filters.descripcion === "" || g.descripcion?.toLowerCase().includes(filters.descripcion.toLowerCase())) &&
    (filters.talla === "" || g.talla === filters.talla) &&
    (filters.estado === "" || g.estado === filters.estado) &&
    (filters.tipo === "" || g.tipo === filters.tipo) &&
    (filters.proveedor === "" || g.proveedor?.toLowerCase().includes(filters.proveedor.toLowerCase()))
  ) || [];
  

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Listado de Prendas</h1>

      {/* Filtros */}
      <GarmentFilters 
        filters={filters}
        setFilters={setFilters}
        tallas={tallas}
        estados={estados}
        tipos={tipos}
        proveedores={proveedores}
      />

      {/* Botón abrir modal */}
      <button
        onClick={handleAdd}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Agregar Prenda
      </button>

      {/* Tabla de prendas */}
      <GarmentTable garments={prendasFiltradas} onEdit={handleEdit}/>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <h2 className="text-lg font-bold mb-4">
                {modalMode === "crear" ? "Agregar nueva prenda" : "Editar prenda"}
          </h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="descripcion"
                placeholder="Descripción"
                value={form.descripcion}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              />

              <select
                name="talla"
                value={form.talla}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              >
                <option value="">Seleccione talla</option>
                {tallas.map((t,index) => (
                    <option key={t.id_Talla} value={String(t.id_Talla)}>{t.Talla}</option>
                 ))}
              </select>

              <select
                name="idEstado"
                value={form.idEstado}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              >
                <option value="">Seleccione estado</option>
                  {estados.map((e) => (
                      <option key={e.id_estado} value={String(e.id_estado)}>{e.nombre}</option>
                  ))}
              </select>

              <select
                name="idTipo"
                value={form.idTipo}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              >
                <option value="">Seleccione tipo</option>
                {tipos.map((t) => (
                      <option key={t.id_tipo} value={t.id_tipo}>{t.nombre}</option>
                ))}
              </select>

              <select
                name="idProveedor"
                value={form.idProveedor}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              >
                <option value="">Seleccione proveedor</option>
                {proveedores.map((p) => (
                    <option key={p.id_proveedor} value={String(p.id_proveedor)}>{p.nombre}</option>
                ))}
              </select>

              <select
                name="idUbicacion"
                value={form.idUbicacion}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-2"
                required
              >
                <option value="">Seleccione ubicación</option>
                {ubicaciones.map((u) => (
                    <option key={u.id_ubicacion} value={String(u.id_ubicacion)}>{u.ubicacion}</option>
                ))}
              </select>

              <input
                type="number"
                name="precio_sugerido"
                placeholder="Precio"
                value={form.precio_sugerido}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1 mb-4"
                required
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
