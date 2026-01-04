import { useContext } from "react"
import { CartContext } from "../../contexts/CartContext"
import type { ProductProps } from "../home";
import { Link, useNavigate } from "react-router-dom";

export function Cart(){
    const { cart, totalValue, addItemCart, removeItemCart } = useContext(CartContext);
    const navigate = useNavigate();

    function handleAddCart(product: ProductProps){
        addItemCart(product);
    
    }
    function handleRemoveCart(product: ProductProps){
        removeItemCart(product);
    }

    return(
        <main className="w-full max-w-7x1 px-4 mx-auto">
            <h1 className="text-center font-bold text-2xl mb-4 mt-10 ">Meu Carrinho</h1>

            {cart.length === 0 && (
                <div className="w-full max-w-7x1 mx-auto text-center flex flex-col justify-center items-center gap-3 mt-25">
                    <p>Nenhum item salvo :(</p>

                    <Link to={"/"} className="bg-zinc-800 py-1 p-5 rounded-2xl text-white cursor-pointer hover:bg-zinc-600">Ver Produtos</Link>
                </div>
            )}

            {cart.length > 0 && (
                cart.map((item) => (
                    <section key={item.id} className="flex items-center justify-between border-b-2 border-gray-300">
                        <img 
                            onClick={() => navigate(`/product/${item.id}`)}
                            src={item.cover} 
                            alt={item.title} 
                            className="w-full max-w-35 cursor-pointer"
                        />

                        <div className="lg:flex lg:gap-60">
                            <strong>
                                Preço: {item.price.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </strong>

                            <div className="flex gap-3">
                                <button className="bg-zinc-600 rounded text-white font-medium flex items-center justify-center px-2 cursor-pointer" onClick={() => handleRemoveCart(item)}> - </button>
                                {item.amount}
                                <button className="bg-zinc-600 rounded text-white font-medium flex items-center justify-center px-2 cursor-pointer" onClick={() => handleAddCart(item)}> + </button>
                            </div>
                        </div>

                        <strong>
                            SubTotal: {item.total.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </strong>
                    </section>
                ))
            )}

            {cart.length !== 0 && (
                <strong>
                    Total: {totalValue.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </strong>
            )}
        </main>
    )
}