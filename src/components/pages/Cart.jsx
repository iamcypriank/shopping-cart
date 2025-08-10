
import { useOutletContext } from "react-router-dom"
import ProductInCart from "../product/ProductInCart";
import SimpleButton from "../button/SimpleButton";

export default function Cart(){
    const { cartItems , updateCartItems } = useOutletContext();
    return <>
        
        { cartItems.total==0 && 
        <div className="h-100 flex justify-center items-center"><p 
        className="text-center"
        >cart is empty</p></div>}

        { !cartItems.total==0 && <section 
        className="my-8 gap-4 px-4 flex flex-col lg:grid lg:grid-cols-[3fr_1fr] h-100  " >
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
        <div className="relative">
        <div 
        className="sticky top-20 flex flex-col gap-2 md:my-12 p-4 border-2 border-myblack h-fit rounded-md">
            <h2 
            className="font-bold">Grand Total</h2>
            <h2 
            className="text-xl font-bold">${cartItems.total}</h2>
            <SimpleButton
            className="font-bold bg-mygreen py-[.5em] px-[1em] w-full text-myblack rounded-md"
            ariaLabel="checkout-button" 
            >Checkout</SimpleButton>
        </div> </div>
    </section> }
    </>
}