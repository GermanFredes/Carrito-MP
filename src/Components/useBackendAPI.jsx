import axios from "axios";

export default function useBackendAPI() {
    const sendToBackend = async (carrito, user) => {
        const parsecarrito = carrito.map(product => ({
            id: product.id,
            title: product.title,
            unit_price: product.unit_price,
            quantity: product.quantity
        }));
        try {
            console.log("Enviando al backend...");
            const res = await axios.post(
                "http://localhost:8000/carrito",
                {
                    items: parsecarrito,
                    user
                }
            );
            console.log(res.data);
            return res.data.preference_id;
        } catch (error) {
            console.error(error);
            return null;
        }
    };
    return {
        sendToBackend
    };
}