from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv
import mercadopago
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

TOKEN_DESARROLLO = os.getenv("TOKEN")

sdk = mercadopago.SDK(TOKEN_DESARROLLO)


class Item(BaseModel):
    id: int
    title: str
    unit_price: float
    quantity: int


class Compra(BaseModel):
    user: str
    items: List[Item]


@app.get("/")
def inicio():
    return {
        "mensaje": "Backend funcionando"
    }


@app.post("/carrito")
def crear_preferencia(compra: Compra):

    preference_data = {
        "items": [
            {
                "id": str(item.id),
                "title": item.title,
                "quantity": item.quantity,
                "unit_price": item.unit_price
            }
            for item in compra.items
        ]
    }

    preference_response = sdk.preference().create(preference_data)
    preference = preference_response["response"]

    return {
        "preference_id": preference["id"],
        "init_point": preference["init_point"],
        "sandbox_init_point": preference["sandbox_init_point"]
    }