import React from 'react';
import useFetch from "./Components/useFetch";
import { useCompra } from "./Components/compra";
import BotonMP from "./Components/botonMP";
import "./App.css";

function App() {
  const { data, loading, error } = useFetch();
  const { carrito, agregar, total, remover} = useCompra();


  if (loading) {
    return <h2>Cargando productos...</h2>;
  }
  if (error) {
    return <h2>{error}</h2>;
  } 
  return (
    <>
      <main>
        <h1>Productos</h1>
        <div className="contenedor-productos">
          {data.map((product) => (
          <article 
            key={product.id} 
            className="articulo"
          >
            <img
              src={product.images?.[0]}
              alt={product.title}
            />
            <h2>
              {product.title}
            </h2>
            <div className="info_productos">
              <button onClick={() => agregar(product)}>
                Agregar
              </button>
              <p>
                ${product.price}
              </p>
            </div>
          </article>
        ))}
      </div>
    </main>
    <footer className="footer-carrito">
      <div className="carrito-contenido">
        <div className="carrito-arriba">
          <h2>
            Carrito ({carrito.length})
          </h2>
          <div className="productos-carrito">
            {carrito.length === 0 ? (
              <p>
                Vacío
              </p>
            ) : (
              carrito.map((item) => (
              <div key={item.id} className="items_carrito">
                <button className="remover"
                onClick={() =>remover(item)}
                >X</button>
                <p>
                  {item.title} x {item.quantity}
                </p>
              </div>
              ))
            )}
          </div>
        </div>
        <div className="carrito-abajo">
          {carrito.length > 0 && (
            <h3 className="total-carrito">
              Total: ${Number(total).toFixed(2)}
            </h3>
          )}
          {carrito.length > 0 && (
            <BotonMP carrito={carrito} />
          )}
        </div>
      </div>
    </footer>

  </>
);
}


export default App;