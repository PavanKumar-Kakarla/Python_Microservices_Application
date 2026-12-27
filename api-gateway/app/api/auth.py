
from fastapi import APIRouter, Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.services.gateway_service import GatewayService


router = APIRouter(
    prefix="/gateway/auth",
    tags=["Authentication"]
)

security = HTTPBearer()


@router.post("/register", status_code=201)
def register_user(user: dict):
    return GatewayService.register_user(data=user)


@router.post("/login")
def login_user(user: dict):
    return GatewayService.login_user(data=user)


@router.get("/me")
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    return GatewayService.get_current_user(
        headers={
            "Authorization": f"Bearer {credentials.credentials}"
        }
    )


@router.post("/refresh")
def refresh_access_token(data: dict):
    return GatewayService.refresh_access_token(data=data)


@router.post("/validate-token")
def validate_token(data: dict):
    return GatewayService.validate_token(data=data)
