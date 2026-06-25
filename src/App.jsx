import ProductoApp from "./components/ProductoApp";

import toyota from "./assets/toyota.jpg";
import FordRanger from "./assets/FordRanger.jpg";
import chevrolet from "./assets/chevrolet.jpeg";

function App() {
  const autos = [
    {
      id: 1,
      imagen: toyota,
      nombre: "Toyota Corolla",
      precio: 18000,
      categoria: "Sedán",
      disponible: true,
    },
    {
      id: 2,
      imagen: FordRanger,
      nombre: "Ford Ranger",
      precio: 32000,
      categoria: "Camioneta",
      disponible: true,
    },
    {
      id: 3,
      imagen: chevrolet,
      nombre: "Chevrolet Tracker",
      precio: 25000,
      categoria: "SUV",
      disponible: false,
    },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">
         Venta de Autos 
      </h1>

      <div className="row">
        {autos.map((auto) => (
          <div className="col-md-4 mb-4" key={auto.id}>
            <ProductoApp
              imagen={auto.imagen}
              nombre={auto.nombre}
              precio={auto.precio}
              categoria={auto.categoria}
              disponible={auto.disponible}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;