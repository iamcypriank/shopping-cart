import { Heart, ShoppingCart, CirclePlus, CircleMinus } from "lucide-react";
import Rating from "./Rating";
import { useState } from "react";
import  Button  from "../button/Button.jsx";
import { updateCart } from "./updateCart.js";
import SimpleButton from "../button/SimpleButton.jsx";
import { Link } from "react-router-dom";

export default function Product({ product , truncate , favorite, updateFavorite, cartItems, updateCartItems }){
    const [ quantity , setQuantity ] = useState(1);
    //checks if it is favorite product

    function checkFavorite(){
     if(!favorite) return false;
       const is =  favorite.find((item)=> item==product.id )
       if(is) return true;
       return false;
    }


    //handles fav button
    function handleFavorite(){
        if(checkFavorite()){
            const updated = favorite.filter((item)=> product.id!=item )
            updateFavorite(updated)
        }else{ 
            updateFavorite([...favorite,product.id])
        }
    }

    //quantity handlers
    function increaseQuantity(){
       if(quantity<20) setQuantity(prev => prev+1);
       else setQuantity(20)
    }

    function decreaseQuantity(){
        if(quantity>1) setQuantity(prev => prev-1);
       else setQuantity(1)
    }


    function slugify(title) {
        return title
            .toLowerCase() // lowercase everything
            .trim() // remove whitespace from start/end
            .replace(/[^a-z0-9\s-]/g, '') // remove special characters except spaces/hyphens
            .replace(/\s+/g, '-') // replace spaces with hyphens
            .replace(/-+/g, '-'); // collapse multiple hyphens
        }



    //handle Add to Cart
    function handleAddToCart(){
        const updated = updateCart(quantity , cartItems , product);
        updateCartItems(updated);
        setQuantity(1);
        

    }

    const url = `${product.id}-${slugify(product.title)}`

    //for dynamic navigatio


    return <div className="flex flex-col items-center" >

        {/* favorite button */}
        <div 
            className="self-end"
            ><button onClick={handleFavorite}><Heart className={`${checkFavorite() ? "fill-red-400" : "" }`} color={ checkFavorite() ? '' : "#1E1E1E"} /></button>
        </div>

        {/* product image */}
        <img 
        className="self-center w-[200px] h-[200px]"
        src={product.image} alt="" />

        {/* product-info */}
        <div className="mt-2 flex flex-col gap-2">
        <h2 
        className={`${truncate ? 'truncate w-75' : ''} font-bold `}><Link to={`/product/${url}`} >{product.title}</Link></h2>
        

        {/* rating */}
        <div 
        className="flex"
        ><Rating rate={product.rating.rate} /></div>
        
        {/* price */}
        <h2 
        className="text-xl"
        >${product.price}</h2>
        </div>
        
        <form 
        onSubmit={(e)=>{
            e.preventDefault();
            handleAddToCart();
        }}
        className="flex gap-4 w-full ">

        {/* cart item quantity */}
        <div 
        className="flex gap-2 items-center">

        <SimpleButton 
        onClick={(e)=>{
            e.preventDefault();
            decreaseQuantity();
        }}>
             <CircleMinus
             
             size={18} />
        </SimpleButton >


        {/* quantity input */}
        <div>
        <input
            className="bg-white  w-10 text-center" 
            value={quantity}
            onChange={(e)=>{
                const value = e.target.value;
                 setQuantity(value);
                
            }}
            onBlur={(e)=>{
                const value = e.target.value;
                if(value>20){
                    setQuantity(20);
                }else if(value<1){
                    setQuantity(1);
                }else{
                    setQuantity(value);
                }
            }}
            tborder-ype="number"  />
            </div>
            <SimpleButton 
            onClick={(e)=>{
                e.preventDefault();
                increaseQuantity();
            }}
            >
                <CirclePlus 
                 
                size={18} />
            </SimpleButton >
        </div>

        {/* add to cart button */}
        <div className="w-full">
            <Button 
            onClick={handleAddToCart}>Add to Cart</Button>
        </div> 

        </form>

    </div>
}