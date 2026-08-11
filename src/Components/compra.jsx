import React, { useState } from 'react';

export function useCompra() {
  const [carrito, setCarrito] = useState([]);
  function agregar(product) {
  setCarrito((carritoAnterior) => {
    const productoExistente = carritoAnterior.find(
      (item) => item.id === product.id
    );

    if (productoExistente) {
      return carritoAnterior.map((item) =>
        item.id === product.id ? {...item,quantity: item.quantity + 1,}
        : item
      );
    }

    return [
      ...carritoAnterior,
      {
        id: product.id,
        title: product.title,
        unit_price: product.price,
        quantity: 1,
      },
    ];
  });
}
  const remover= (product) => setCarrito( carritoAnterior => carritoAnterior.filter(
    item => item.id !== product.id)
    )
  
  const total = carrito.reduce((suma, item) => suma + item.unit_price * item.quantity, 0).toFixed(2)

  return {
    carrito,
    agregar,
    remover,
    total
  };

}