import { useContext, useEffect, useState } from "react";
import { BsCartPlus } from "react-icons/bs";
import { api } from "../../services/api";
import { CartContext } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export interface ProductProps{
    id: number;
    title: string;
    description: string;
    price: number;
    cover: string;
}

export function Home(){
    const [ products, setProducts ] = useState<ProductProps[]>([]);
    const { addItemCart } = useContext(CartContext);
    const navigate = useNavigate();

    useEffect(() => {
        async function getProducts(){
            const response = await api.get('/products');

            setProducts(response.data);
        }

        getProducts();
    }, []);

    function handleAddCart(product: ProductProps){
        addItemCart(product);
        toast.success("Item adicionado ao carrinho", {
            style:{
                backgroundColor: "#121212",
                color: "#FFF"
            }
        });
    }

    return (
        <main className="w-full max-w-7x1 px-4 mx-auto mb-14">
            <h1 className="text-center font-bold text-2xl mb-4 mt-10 ">Produtos em Alta</h1>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
                {products.map((product) => (
                    <section key={product.id} className="w-full flex flex-col bg-zinc-300 items-center rounded-xl">
                        <img 
                            onClick={() => navigate(`/product/${product.id}`)}
                            className="w-[90%] rounded-lg max-h-70 mb-2 mt-2 cursor-pointer"
                            src={product.cover} 
                            alt={product.title} 
                        />

                        <p className="font-medium mt-1 mb-2 w-[90%] text-center">{product.title}</p>
                        <div className="flex gap-3 items-center mb-2">
                            <strong className="text-zinc-700/90 ">
                                {product.price.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </strong>
                            <button onClick={() => handleAddCart(product)} className="bg-zinc-900 p-1 rounded mb cursor-pointer">
                                <BsCartPlus size={20} color="#FFF"/>
                            </button>
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}