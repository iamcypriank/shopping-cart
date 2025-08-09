
import { useOutletContext } from "react-router-dom"
import ProductInCart from "../product/ProductInCart";

export default function Cart(){
    const { cartItems , updateCartItems } = useOutletContext();
    console.log(cartItems);
    return <>
        
        { cartItems.total==0 && 
        <div className="h-100 flex justify-center items-center"><p 
        className="text-center"
        >cart is empty</p></div>}

        { !cartItems.total==0 && <section 
        className="my-8 px-4 grid grid-cols-[3fr_1fr] h-100  " >
        <div className="flex flex-col gap-4">
        <h1 
        className="text-2xl font-bold"
        >Your Cart</h1>
        { cartItems.cart.map(( item )=>{
            return <ProductInCart 
            key={item.product.id}
            cartItems={cartItems}
            updateCartItems={updateCartItems}
            item={item}
            />
        }) }
        </div> 
        <div>
            <h1>hello</h1>
        </div> 
    </section> }
    </>
}