import Rating from "./Rating";
import Button from "../button/Button";
import { CircleMinus, CirclePlus,Trash } from "lucide-react";
import { updateCart , deleteFromCart } from "./updateCart";
import SimpleButton from "../button/SimpleButton";

export default function ProductInCart({ item ,cartItems , updateCartItems }){


    // handles increament
    function handleIncreament(){
        let quantity = null;
        if(item.quantity>=20){
            return;
        }else{
            quantity = item.quantity+1;
        }

        const updated = updateCart(quantity,cartItems,item.product,true);
        updateCartItems(updated);
        
    }

    // handles decreament
    function handleDecreament(){
        let quantity = null;
        if(item.quantity<=1){
            return;
        }else{
            quantity = item.quantity-1;
        }

        const updated = updateCart(quantity,cartItems,item.product,true);
        updateCartItems(updated);
    }


    //handles delete
    function handleDelete(){
        const updated = deleteFromCart(cartItems,item.id);
        console.log(updated);
        updateCartItems(updated);
    }
    


    return <div
        className="flex flex-col  gap-4 bg-mygray p-8 rounded-md"
        >
         <div className="flex gap-4">
        <div className=" flex items-center justify-center shrink-0 h-[100px] w-[100px] ">
            <img 
            className=" object-contain"
            src={item.product.image} alt="" />
        </div>
            <div className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">{item.product.title}</h2>
                <div className="flex">
                    <Rating rate={item.product.rating.rate}/>
                </div>
                <h2 className="text-xl">${item.product.price}</h2>
                <p className="font-bold">Total : ${item.total} </p>
            </div>
        </div>

        <div className="flex justify-between items-center">
            {/* quantity */}
            <div className="flex  items-center gap-2">
                <SimpleButton  
                onClick={handleDecreament}>
                    <CircleMinus
                    size={16} 
                    />
                </SimpleButton >
                <p>{item.quantity}</p>
                <SimpleButton 
                onClick={handleIncreament}>
                    <CirclePlus 
                    size={16}
                    />
                </SimpleButton >
            </div>

            {/* delete button */}
            <div >
                <SimpleButton
                className="bg-red-400 w-fit p-1 rounded-md stroke-white"
                onClick={handleDelete}
                ><Trash  
                className="stroke-white"
                size={16} /></SimpleButton>
            </div>
        </div>
    </div>
}