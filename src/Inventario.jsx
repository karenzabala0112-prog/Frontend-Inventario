// Proyecto Frontend - React JS
// Evidencia: GA7-220501096-AA4-EV01
// Autora: Karen Nieto
// Módulo: Inventario

import React, { useState } from "react";

function Inventario() {
  // Estado para almacenar productos
  const [productos, setProductos] = useState([]);

  // Estado para el formulario
  const [formulario, setFormulario] = useState({
    nombre: "",
    cantidad: "",
  });

  // Maneja cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  // Agrega un producto al inventario
  const agregarProducto = (e) => {
    e.preventDefault();

    if (formulario.nombre === "" || formulario.cantidad === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    setProductos([
      ...productos,
      {
        id: Date.now(),
        nombre: formulario.nombre,
        cantidad: formulario.cantidad,
      },
    ]);

    // Limpia el formulario
    setFormulario({ nombre: "", cantidad: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Módulo de Inventario</h1>

      {/* Formulario de registro */}
      <form onSubmit={agregarProducto}>
        <div>
          <label>Nombre del producto:</label><br />
          <input
            type="text"
            name="nombre"
            value={formulario.nombre}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Cantidad:</label><br />
          <input
            type="number"
            name="cantidad"
            value={formulario.cantidad}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Agregar</button>
      </form>

      {/* Listado de productos */}
      <h2>Productos registrados</h2>
      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            {p.nombre} - Cantidad: {p.cantidad}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventario;
