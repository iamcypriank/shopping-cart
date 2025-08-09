import { useOutletContext } from "react-router-dom"
import { useFetchProducts } from "../../hooks/useFetchProducts";
import { Loading } from "../Loading";
import Product from "../product/Product.jsx";
import Error from "./Error.jsx";
import { Link } from "react-router-dom";
import  headphoneImage  from "../../assets/product/headphone.png";


export default function Home(){
    const { cartItems , updateCartItems, favorite , updateFavorite } = useOutletContext();
    const { products, loading, error } = useFetchProducts('?limit=4');


    return <section 
    className=" flex flex-col gap-8">
        { loading && <Loading />}
        { error && <Error />}
        
       { products &&  <><div 
        className="relative h-60 w-full bg-mygreen rounded-md flex flex-col gap-4 justify-center items-center">
            {/* hero section  */}
            <div className="flex flex-col gap-4 justify-center items-center">
            
            {/* hero title */}
            <div 
            className="z-[99] flex flex-col text-center">
                <h1 className="text-4xl font-bold">welcome</h1>
                <p  className="text-4xl font-bold">to</p>
                <h1 className="text-4xl font-bold">shopby</h1>
            </div>

            {/* hero button */}
            <div 
            className="z-[99]  font-bold rounded-2xl bg-myblack text-mygray px-[1em] py-[.25em] hover:bg-white hover:text-black  ">
                <Link to="/shop">Shop Now</Link>
            </div>

            </div>

            {/* hero image */}
            <img  
                className="min-[825px]:block hidden absolute z-[1] left-[-20px] bottom-[10px] max-w-[350px]  h-auto object-contain pointer-events-none" 
                src={headphoneImage} alt="logo" />
            </div>

         {/* new arrivals title */}
        <div>
            <h1 
            className="text-4xl text-center font-medium"
            >New Arrivals</h1>
        {/* products */}
        <div className="my-8  grid gap-4 grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))]">
        
        
        { products.map((item)=>{
            return <div 
             className="rounded-xl bg-mygray py-8 px-4 gap-4 flex flex-col items-start"
            key={item.id} ><Product
            favorite={favorite}
            updateFavorite={updateFavorite}
            truncate={true}
            cartItems={cartItems}
            updateCartItems={updateCartItems}
            product={item} /></div>
        })}
        </div>
        </div>
        </>}
    
    </section>
    

}