import { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../../contexts/CartContext";

export function Header(){
    const { cartAmount } = useContext(CartContext);

    return(
        <header className="w-full bg-slate-200 px-1">
            <nav className="w-full max-w-7x1 h-14 flex items-center justify-between px-5 mx-auto">
                <Link to={"/"} className="font-bold text-2x1">Dev Shop</Link>

                <Link to={"/cart"} className="relative">
                    <FaShoppingCart size={24}/>
                    {cartAmount > 0 && (
                        <span className="absolute -top-3 -right-4 bg-sky-400 rounded-full w-full h-full flex items-center justify-center text-white">
                            {cartAmount}
                        </span>
                    )}
                </Link>
            </nav>
        </header>
    )
}