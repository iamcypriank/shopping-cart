import { useOutletContext, useParams } from "react-router-dom"
import { useFetchProducts } from "../../hooks/useFetchProducts";
import { Loading } from "../Loading";
import Error from "./Error";
import Rating from "../product/Rating";
import { useState } from "react";
import { updateCart } from "../product/updateCart";
import { Heart, ShoppingCart, CirclePlus, CircleMinus } from "lucide-react";
import SimpleButton from "../button/SimpleButton";
import Button from "../button/Button";

export default  function ProductPage(){
    const { slug } = useParams();
    const  id  = slug.split('-')[0];
    const { favorite, updateFavorite, cartItems, updateCartItems } = useOutletContext();
    const { products , error , loading } = useFetchProducts(id);
    const [ quantity , setQuantity ] = useState(1);
        //checks if it is favorite product
    
        function checkFavorite(){
         if(!favorite) return false;
           const is =  favorite.find((item)=> item==products.id )
           if(is) return true;
           return false;
        }
    
    
        //handles fav button
        function handleFavorite(){
            if(checkFavorite()){
                const updated = favorite.filter((item)=> products.id!=item )
                updateFavorite(updated)
            }else{ 
                updateFavorite([...favorite,products.id])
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

        function handleAddToCart(){
            const updated = updateCart(quantity , cartItems , products);
            updateCartItems(updated);
            setQuantity(1);

         }


    return <div>
        { loading && <Loading /> }
        { error && <Error />}
        { products && 
            <section className="mt-10 flex flex-col gap-4">
                <div>
                <img className="h-[150px] w-[150px] object-contain" src={products.image} alt="" />
                <div className="flex flex-col">
                <h2 className="text-xl font-bold">{products.title}</h2>
                <p className="text-sm text-gray-700">{products.description}</p>
                <div className="flex my-1">
                    <Rating rate={products.rating.rate} />
                </div>
                <h2 className="text-xl ">${products.price}</h2>
                </div>
                </div>
                <div>
                    <form 
                        onSubmit={(e)=>{
                            e.preventDefault();
                            handleAddToCart();
                        }}
                        className="flex flex-col gap-4 w-full ">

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
                        <div className="w-[200px]">
                            <Button 
                            onClick={handleAddToCart}>Add to Cart</Button>
                        </div> 

                        </form>

                </div>
            </section>
        }
    </div>
}