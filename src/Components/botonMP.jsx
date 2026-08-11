import axios from "axios";

function BotonMP({ carrito }) {

  const pagar = async () => {
    try {

      const respuesta = await axios.post(
        "http://127.0.0.1:8000/carrito",
        {
          user: "German",
          items: carrito
        }
      );

      console.log(respuesta.data);

      window.location.href = respuesta.data.sandbox_init_point;

    } catch (error) {
      console.log(error);
      alert("Error: " + error.message);
    }
  };


  return (
    <button onClick={pagar}>
      Pagar con Mercado Pago
    </button>
  );
}

export default BotonMP;