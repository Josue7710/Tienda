function ProductoApp({
  imagen,
  nombre,
  precio,
  categoria,
  disponible,
}) {
  return (
    <div className="card shadow h-100">
      <img
        src={imagen}
        alt={nombre}
        className="card-img-top"
        style={{
          height: "250px",
          objectFit: "cover",
        }}
      />

      <div className="card-body">
        <h4>{nombre}</h4>

        <p>
          <strong>Categoría:</strong> {categoria}
        </p>

        <p>
          <strong>Precio:</strong> ${precio}
        </p>

        <p>
          <strong>Estado:</strong>{" "}
          {disponible ? "Disponible" : "Vendido"}
        </p>
      </div>
    </div>
  );
}

export default ProductoApp;