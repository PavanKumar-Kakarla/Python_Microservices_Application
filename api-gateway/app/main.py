
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.gateway import router as gateway_router
from app.middleware.logger import LoggingMiddleware
from app.core.exceptions import GatewayException
from app.core.exception_handler import gateway_exception_handler
from app.api.products import router as product_router
from app.api.cart import router as cart_router
from app.api.orders import router as orders_router
from app.api.payments import router as payments_router
from app.api.auth import router as auth_router


app = FastAPI(
    title=settings.APP_NAME
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Exception Handling
app.add_exception_handler(
    GatewayException,
    gateway_exception_handler
)


# Logging Middleware
app.add_middleware(LoggingMiddleware)


# API Routers
app.include_router(auth_router)
app.include_router(gateway_router)
app.include_router(product_router)
app.include_router(cart_router)
app.include_router(orders_router)
app.include_router(payments_router)


@app.get("/")
def root():
    return {
        "message": "API Gateway is running."
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
