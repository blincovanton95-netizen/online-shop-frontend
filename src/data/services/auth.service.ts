import axios, { HttpStatusCode } from "axios"
import { ErrorBadRequest } from "../../utils/errors/badRequest.error"

export const register = async (login: string, email: string, password: string) => {
    try {
        await axios.post('http://localhost:8080/auth/register', { login, email, password })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            }
            else {
                throw new Error('')
            }
        }
    }
}

export const login = async (email: string, password: string) => {
    try {
        await axios.post('http://localhost:8080/auth/register', { email, password })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            }
            else {
                throw new Error('')
            }
        }        
    }
}

export const addToCart = async (productId: number, quantity: number = 1) => {
    try {
        await axios.post('http://localhost:8080/cart/add', { productId, quantity })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to add item to cart')
            }
        }
    }
}

export const updateCartItem = async (cartItemId: number, quantity: number) => {
    try {
        await axios.put(`http://localhost:8080/cart/update/${cartItemId}`, { quantity })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to update cart item')
            }
        }
    }
}

export const removeFromCart = async (cartItemId: number) => {
    try {
        await axios.delete(`http://localhost:8080/cart/remove/${cartItemId}`)
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to remove item from cart')
            }
        }
    }
}

export const clearCart = async () => {
    try {
        await axios.delete('http://localhost:8080/cart/clear')
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to clear cart')
            }
        }
    }
}

export const updateQuantity = async (cartItemId: number, change: number) => {
    try {
        await axios.patch(`http://localhost:8080/cart/quantity/${cartItemId}`, { change })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to update quantity')
            }
        }
    }
}

export const createOrder = async (cartItems: any[], totalPrice: number) => {
    try {
        await axios.post('http://localhost:8080/orders/create', { 
            items: cartItems, 
            totalPrice 
        })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to create order')
            }
        }
    }
}

export const getCart = async () => {
    try {
        const response = await axios.get('http://localhost:8080/cart')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            } else {
                throw new Error('Failed to load cart')
            }
        }
    }
}