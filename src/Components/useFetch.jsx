import React, { useEffect, useState } from 'react';
import axios from "axios";


export default function useFetch() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function obtenerProductos() {
      try {
        const respuesta = await axios.get(
          "https://dummyjson.com/products"
        );
        setData(respuesta.data.products);
      } catch (error) {
        console.log(error);
        setError(
          "Error al cargar productos"
        );
      } finally {
        setLoading(false);
      }
    }
    obtenerProductos();
  }, []);
  return {
    data,
    loading,
    error
  };
}