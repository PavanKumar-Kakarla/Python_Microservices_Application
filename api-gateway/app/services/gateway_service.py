from app.clients.base_client import BaseHttpClient
from app.core.config import settings


class GatewayService:
    
    # ==============================
    # Auth Service
    # ==============================
    
    # @staticmethod
    # def register_user(data: dict):
        
    #     response = BaseHttpClient.post(
    #         url=f"{settings.AUTH_SERVICE_URL}/auth/register",
    #         data=data
    #     )
        
    #     return response.json()
    
    @staticmethod
    def register_user(data: dict):
        
        # Prepare authentication data
        auth_data = {
            "email": data["email"],
            "password": data["password"]
        }
        
        # Prepare user profile data
        profile_data = {
            "email": data["email"],
            "first_name": data["first_name"],
            "last_name": data["last_name"],
            "phone": data.get("phone") or None
        }
        
        # Create Authentication account
        auth_response = BaseHttpClient.post(
            url=f"{settings.AUTH_SERVICE_URL}/auth/register",
            data=auth_data
        )
        
        auth_result = auth_response.json()
        
        # Create user profile
        profile_result = GatewayService.create_user(
            data=profile_data,
            headers={}
        )
        
        # Return Registration result
        return {
            "message": "User registered successfully.",
            "user": auth_result,
            "profile": profile_result
        }
    
    
    @staticmethod
    def login_user(data: dict):

        response = BaseHttpClient.post(
            url=f"{settings.AUTH_SERVICE_URL}/auth/login",
            data=data
        )

        return response.json()

    @staticmethod
    def get_current_user(headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.AUTH_SERVICE_URL}/auth/me",
            headers=headers
        )

        return response.json()

    @staticmethod
    def refresh_access_token(data: dict):

        response = BaseHttpClient.post(
            url=f"{settings.AUTH_SERVICE_URL}/auth/refresh",
            data=data
        )

        return response.json()

    @staticmethod
    def validate_token(data: dict):

        response = BaseHttpClient.post(
            url=f"{settings.AUTH_SERVICE_URL}/auth/validate-token",
            data=data
        )

        return response.json()
    

    # ==============================
    # User Service
    # ==============================

    @staticmethod
    def get_user(user_id: int, headers: dict):

        response = BaseHttpClient.get(

            url=f"{settings.USER_SERVICE_URL}/users/{user_id}",

            headers=headers
        )

        return response.json()


    @staticmethod
    def create_user(data: dict, headers: dict):

        response = BaseHttpClient.post(
            url=f"{settings.USER_SERVICE_URL}/users",
            headers=headers,
            data=data
        )

        return response.json()


    @staticmethod
    def update_user(user_id: int, data: dict, headers: dict):

        response = BaseHttpClient.put(
            url=f"{settings.USER_SERVICE_URL}/users/{user_id}",
            headers=headers,
            data=data
        )

        return response.json()


    @staticmethod
    def delete_user(user_id: int, headers: dict):

        response = BaseHttpClient.delete(
            url=f"{settings.USER_SERVICE_URL}/users/{user_id}",
            headers=headers
        )

        return response.status_code



    # ==============================
    # Product Service
    # ==============================

    @staticmethod
    def get_products(headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.PRODUCT_SERVICE_URL}/products",
            headers=headers
        )

        return response.json()


    @staticmethod
    def get_product(product_id: int, headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.PRODUCT_SERVICE_URL}/products/{product_id}",
            headers=headers
        )

        return response.json()


    @staticmethod
    def create_product(data: dict, headers: dict):

        response = BaseHttpClient.post(
            url=f"{settings.PRODUCT_SERVICE_URL}/products",
            headers=headers,
            data=data
        )

        return response.json()


    @staticmethod
    def update_product(product_id: int, data: dict, headers: dict):

        response = BaseHttpClient.put(
            url=f"{settings.PRODUCT_SERVICE_URL}/products/{product_id}",
            headers=headers,
            data=data
        )

        return response.json()


    @staticmethod
    def delete_product(product_id: int, headers: dict):

        response = BaseHttpClient.delete(
            url=f"{settings.PRODUCT_SERVICE_URL}/products/{product_id}",
            headers=headers
        )

        return response.status_code


    @staticmethod
    def get_user_by_email(email: str):
        response = BaseHttpClient.get(
            url=f"{settings.USER_SERVICE_URL}/users/email/{email}"
        )

        return response.json()


    @staticmethod
    def get_cart(headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.CART_SERVICE_URL}/cart",
            headers=headers
        )

        return response.json()


    @staticmethod
    def add_item(data: dict, headers: dict):

        response = BaseHttpClient.post(
            url=f"{settings.CART_SERVICE_URL}/cart/items",
            headers=headers,
            data=data
        )

        return response.json()


    @staticmethod
    def update_item(headers: dict, product_id: int, data: dict):

        response = BaseHttpClient.put(
            url=f"{settings.CART_SERVICE_URL}/cart/items/{product_id}",
            headers=headers,
            data=data
        )

        return response.json()
    

    @staticmethod
    def remove_item(headers: dict, product_id: int):

        response = BaseHttpClient.delete(
            url=f"{settings.CART_SERVICE_URL}/cart/items/{product_id}",
            headers=headers
        )

        return response.status_code


    @staticmethod
    def clear_cart(headers: dict):

        response = BaseHttpClient.delete(
            url=f"{settings.CART_SERVICE_URL}/cart",
            headers=headers
        )

        return response.status_code


    @staticmethod
    def get_orders(headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.ORDER_SERVICE_URL}/orders",
            headers=headers
        )

        return response.json()


    @staticmethod
    def create_order(headers: dict):

        response = BaseHttpClient.post(
            url=f"{settings.ORDER_SERVICE_URL}/orders",
            headers=headers
        )

        return response.json()


    @staticmethod
    def get_order(order_id: int, headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.ORDER_SERVICE_URL}/orders/{order_id}",
            headers=headers
        )

        return response.json()


    @staticmethod
    def update_order_status(order_id: int, data: dict, headers: dict):

        response = BaseHttpClient.put(
            url=f"{settings.ORDER_SERVICE_URL}/orders/{order_id}/status",
            data=data,
            headers=headers
        )

        return response.json()


    @staticmethod
    def create_payment(data: dict, headers: dict):

        response = BaseHttpClient.post(
            url=f"{settings.PAYMENT_SERVICE_URL}/payments",
            data=data,
            headers=headers
        )

        return response.json()


    @staticmethod
    def get_payment(payment_id: int, headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.PAYMENT_SERVICE_URL}/payments/{payment_id}",
            headers=headers
        )

        return response.json()


    @staticmethod
    def get_payment_by_order(order_id: int, headers: dict):

        response = BaseHttpClient.get(
            url=f"{settings.PAYMENT_SERVICE_URL}/payments/order/{order_id}",
            headers=headers
        )

        return response.json()


    @staticmethod
    def process_payment(payment_id: int, headers: dict):
        response = BaseHttpClient.post(
            url=f"{settings.PAYMENT_SERVICE_URL}/payments/{payment_id}/process",
            headers=headers
        )

        return response.json()