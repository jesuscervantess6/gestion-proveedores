import { useState, useEffect } from "react";
import Swal from "sweetalert2";

const STORAGE_KEY = "proveedores_tienda_alejandro";

const INITIAL_FORM = {
  nombre: "",
  contacto: "",
  telefono: "",
  correo: "",
  direccion: "",
};

export default function App() {
  const [proveedores, setProveedores] = useState(() => {
    const guardados = localStorage.getItem(STORAGE_KEY);
    return guardados ? JSON.parse(guardados) : [];
  });

  const [form, setForm] = useState(INITIAL_FORM);
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proveedores));
  }, [proveedores]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validarFormulario = () => {
    const { nombre, contacto, telefono, correo, direccion } = form;

    if (
      !nombre.trim() ||
      !contacto.trim() ||
      !telefono.trim() ||
      !correo.trim() ||
      !direccion.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Todos los campos son obligatorios.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo.trim())) {
      Swal.fire({
        icon: "error",
        title: "Correo inválido",
        text: "Por favor ingresá un correo electrónico válido.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    const telRegex = /^[0-9+\-\s]{8,15}$/;
    if (!telRegex.test(telefono.trim())) {
      Swal.fire({
        icon: "error",
        title: "Teléfono inválido",
        text: "El teléfono debe contener entre 8 y 15 dígitos.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    if (editandoId) {
      setProveedores((prev) =>
        prev.map((item) =>
          item.id === editandoId ? { ...form, id: editandoId } : item
        )
      );
      setEditandoId(null);
      setForm(INITIAL_FORM);

      Swal.fire({
        icon: "success",
        title: "Proveedor actualizado",
        text: "Los cambios se guardaron correctamente.",
        timer: 1800,
        showConfirmButton: false,
      });
    } else {
      const nuevoProveedor = {
        ...form,
        id: crypto.randomUUID(),
      };
      setProveedores((prev) => [nuevoProveedor, ...prev]);
      setForm(INITIAL_FORM);

      Swal.fire({
        icon: "success",
        title: "Proveedor registrado",
        text: "El nuevo proveedor se agregó a la lista.",
        timer: 1800,
        showConfirmButton: false,
      });
    }
  };

  const handleEditar = (proveedor) => {
    setForm({
      nombre: proveedor.nombre,
      contacto: proveedor.contacto,
      telefono: proveedor.telefono,
      correo: proveedor.correo,
      direccion: proveedor.direccion,
    });
    setEditandoId(proveedor.id);
  };

  const handleCancelarEdicion = () => {
    setForm(INITIAL_FORM);
    setEditandoId(null);
  };

  const handleEliminar = (proveedor) => {
    Swal.fire({
      title: `¿Eliminar a ${proveedor.nombre}?`,
      text: "Esta acción no se puede deshacer.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        setProveedores((prev) => prev.filter((item) => item.id !== proveedor.id));
        if (editandoId === proveedor.id) {
          handleCancelarEdicion();
        }
        Swal.fire({
          icon: "success",
          title: "Eliminado",
          text: "El proveedor fue eliminado correctamente.",
          timer: 1600,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">
            Gestión de Proveedores
          </h1>
          <p className="text-slate-500 mt-1">
            Sistema interno de administración de suministros
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              {editandoId ? "Editar Proveedor" : "Registrar Nuevo Proveedor"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nombre de la Empresa
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Distribuidora Central"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Persona de Contacto
                </label>
                <input
                  type="text"
                  name="contacto"
                  value={form.contacto}
                  onChange={handleChange}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Teléfono
                </label>
                <input
                  type="text"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Ej. 9988-7766"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  name="correo"
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="contacto@proveedor.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Dirección
                </label>
                <input
                  type="text"
                  name="direccion"
                  value={form.direccion}
                  onChange={handleChange}
                  placeholder="Ej. Barrio Los Andes, 4ta Calle"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition"
                >
                  {editandoId ? "Guardar Cambios" : "Agregar Proveedor"}
                </button>

                {editandoId && (
                  <button
                    type="button"
                    onClick={handleCancelarEdicion}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-2 px-4 rounded-lg text-sm transition"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Tabla de Proveedores */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                Lista de Proveedores
              </h2>
              <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                Total: {proveedores.length}
              </span>
            </div>

            {proveedores.length === 0 ? (
              <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                No hay proveedores registrados aún. Agregá uno desde el formulario.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-3 px-3">Empresa</th>
                      <th className="py-3 px-3">Contacto</th>
                      <th className="py-3 px-3">Teléfono</th>
                      <th className="py-3 px-3">Correo</th>
                      <th className="py-3 px-3">Dirección</th>
                      <th className="py-3 px-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {proveedores.map((prov) => (
                      <tr key={prov.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3 font-medium text-slate-800">
                          {prov.nombre}
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {prov.contacto}
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {prov.telefono}
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {prov.correo}
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          {prov.direccion}
                        </td>
                        <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            onClick={() => handleEditar(prov)}
                            className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-medium px-2.5 py-1.5 rounded transition"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleEliminar(prov)}
                            className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-2.5 py-1.5 rounded transition"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}