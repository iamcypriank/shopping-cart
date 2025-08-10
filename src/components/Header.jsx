import { UserCircle, ShoppingCart, Origami, BookHeart  } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header(){
    return <header 
    className="z-[9999] bg-white w-full sticky top-0 px-4 py-4 flex justify-between">

        {/* logo */}
        <div 
        className="flex justify-center items-center">
           <Link 
           to="/">
            <Origami
            size={32}
            color="#1E1E1E"
            /></Link>
        </div>
        {/* nav */}
        <nav 
        className="font-medium flex gap-4 sm:gap-16">
            <Link 
            className="hover:text-mygreen active:text-mygreen"
            to="/">Home</Link>

            <Link 
            className="hover:text-mygreen active:text-mygreen"
            to="/shop">Shop</Link>

            <Link
            to="/"
            className="hover:text-mygreen active:text-mygreen"
            > <BookHeart /></Link>

            <Link 
            to="/cart"
            className="hover:text-mygreen active:text-mygreen"
            ><ShoppingCart /></Link>

            <Link
            className="hover:text-mygreen active:text-mygreen"
            ><UserCircle /></Link>
        </nav>
    </header>
 
}