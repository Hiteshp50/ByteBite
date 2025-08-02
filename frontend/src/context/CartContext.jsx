import { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // Get initial cart items from local storage
    const initialCartItems = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [];
    const [cartItems, setCartItems] = useState(initialCartItems);
    
    // Get initial shipping address from local storage
    const initialShippingAddress = localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')) : {};
    const [shippingAddress, setShippingAddress] = useState(initialShippingAddress);


    const updateLocalStorage = (items) => {
        localStorage.setItem('cartItems', JSON.stringify(items));
    };

    const addToCart = (pizza) => {
        const exist = cartItems.find((x) => x._id === pizza._id);
        let newCartItems;
        if (exist) {
            newCartItems = cartItems.map((x) =>
                x._id === pizza._id ? { ...exist, qty: exist.qty + 1 } : x
            );
        } else {
            newCartItems = [...cartItems, { ...pizza, qty: 1 }];
        }
        setCartItems(newCartItems);
        updateLocalStorage(newCartItems);
    };

    // NEW FUNCTION
    const decreaseQuantity = (pizza) => {
        const exist = cartItems.find((x) => x._id === pizza._id);
        let newCartItems;
        if (exist.qty === 1) {
            // If quantity is 1, remove it from cart
            newCartItems = cartItems.filter((x) => x._id !== pizza._id);
        } else {
            newCartItems = cartItems.map((x) =>
                x._id === pizza._id ? { ...exist, qty: exist.qty - 1 } : x
            );
        }
        setCartItems(newCartItems);
        updateLocalStorage(newCartItems);
    };


    const removeFromCart = (pizzaId) => {
        const newCartItems = cartItems.filter((x) => x._id !== pizzaId);
        setCartItems(newCartItems);
        updateLocalStorage(newCartItems);
    };

    // NEW FUNCTION
    const saveShippingAddress = (data) => {
        setShippingAddress(data);
        localStorage.setItem('shippingAddress', JSON.stringify(data));
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cartItems');
    };

    return (
        <CartContext.Provider value={{ cartItems, shippingAddress, addToCart, decreaseQuantity, removeFromCart, saveShippingAddress, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;