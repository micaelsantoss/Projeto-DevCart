import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { api } from "../../services/api";
import type { ProductProps } from "../home";
import { BsCartPlus } from "react-icons/bs";
import { CartContext } from "../../contexts/CartContext";
import toast from "react-hot-toast";

export function ProductDetails(){
    const [ product, setProduct ] = useState<ProductProps>();
    const { addItemCart } = useContext(CartContext);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        async function getProduct(){
            const product = await api.get(`/products/${id}`);

            setProduct(product.data);
        }

        getProduct();
    }, [id]);

    function handleAddCart(product: ProductProps){
        addItemCart(product);
        toast.success("Item adicionado ao carrinho", {
            style:{
                backgroundColor: "#121212",
                color: "#FFF"
            }
        });

        navigate("/cart");
    }

    return(
        <div className="w-full max-w-5xl px-4 mx-auto mt-10 lg:mt-20">
            <div className="flex flex-col lg:flex-row gap-15 items-center">
                <img 
                    src={product?.cover} 
                    alt={product?.title} 
                    className=" rounded-lg max-h-70"
                />
                <div>
                    <h1 className="font-bold text-xl mb-5">{product?.title}</h1>
                    <p>{product?.description}</p>

                    <div className="flex gap-3 items-center mb-10 mt-5">
                        <strong className="text-zinc-700/90 ">
                            {product?.price.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </strong>
                        <button onClick={() => handleAddCart(product)} className="bg-zinc-900 p-1 rounded mb cursor-pointer">
                            <BsCartPlus size={20} color="#FFF"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}