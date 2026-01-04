import { createContext, useState, type ReactNode } from "react";
import type { ProductProps } from "../pages/home";

interface CartContextData{
    cart: CartProps[];
    cartAmount: number;
    addItemCart: (newItem: ProductProps) => void;
    removeItemCart: (newItem: ProductProps) => void;
    totalValue: number;
}

interface CartProps{
    id: number;
    title: string;
    description: string;
    price: number;
    cover: string;
    amount: number;
    total: number;
}

interface CartProviderProps{
    children: ReactNode;
}

export const CartContext = createContext({} as CartContextData);

function CartProvider({children}: CartProviderProps){
    const [ cart, setCart ] = useState<CartProps[]>([]);
    const [ totalValue, setTotalValue ] = useState<number>(0);

    function addItemCart(newItem: ProductProps){
        const indexItem = cart.findIndex(item => item.id === newItem.id);

        if(indexItem !== -1){
            const cartList = cart;

            cartList[indexItem].amount = cartList[indexItem].amount + 1;
            cartList[indexItem].total = cartList[indexItem].amount * cartList[indexItem].price;
            
            setCart(cartList);
            setTotalValue(totalValue + cartList[indexItem].price);
            return;
        }

        const data = {
            ...newItem,
            amount: 1,
            total: newItem.price
        }

        setCart(products => [...products, data]);
        setTotalValue(totalValue + data.total);
    }

    function removeItemCart(newItem: ProductProps){
        const indexItem = cart.findIndex(item => item.id === newItem.id);
        if(indexItem !== -1){
            const cartList = cart;

            if(cartList[indexItem].amount === 1){
                const item = cartList[indexItem];

                cartList[indexItem].amount = cartList[indexItem].amount - 1;
                setTotalValue(totalValue - cartList[indexItem].price);

                const newCartList = cartList.filter(cartItem => cartItem.id !== item.id);
                
                setCart(newCartList);
                return;
            }

            cartList[indexItem].amount = cartList[indexItem].amount - 1;
            cartList[indexItem].total = cartList[indexItem].amount * cartList[indexItem].price;
            
            setCart(cartList);
            setTotalValue(totalValue - cartList[indexItem].price);
            return;
        }
    }

    return(
        <CartContext.Provider 
            value={{ 
                cart, 
                cartAmount: cart.length,
                addItemCart,
                removeItemCart,
                totalValue  
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider;