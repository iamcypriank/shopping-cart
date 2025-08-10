import { useOutletContext } from "react-router-dom"
import { Loading } from "../Loading"
import { useEffect, useState } from "react"
import Error from "./Error";
import { useFetchProducts } from "../../hooks/useFetchProducts";
import { Layers2, ListFilter  } from "lucide-react"
import Product from "../product/Product";



export default function Shop(){
   const { cartItems , updateCartItems, favorite , updateFavorite } = useOutletContext();
   const [ category , setCategory ] = useState('');
   const [ sort , setSort ] = useState('relevance');
   const { products , error , loading } = useFetchProducts(category);
   const [ currentProducts , updateCurrentProducts ] = useState(null);

   useEffect(()=>{
    updateCurrentProducts([]);
   },[category])

   useEffect(()=>{
    if(!products) return
    updateCurrentProducts(products);
   },[products])

   useEffect(()=>{
    if(!products) return
    let updated = [...products];

    if(sort=='low'){
        updated.sort((a,b)=> a.price - b.price);
    }else if(sort=='high'){
        updated.sort((a,b)=> b.price - a.price);
    }else if(sort=='rating'){
        updated.sort((a,b)=> a.rating.rate - b.rating.rate)
    }

    updateCurrentProducts(updated);
   },[sort])

    return <div>
        <nav className="flex justify-between">  
            {/* by-category */}
            <div 
            className="flex items-center gap-2">
             <Layers2 
             size={16} />
                <select 
                aria-label="search-product-by-category"
                className="text-sm border-2 border-myblack rounded-md p-1"
                name="" id="" onChange={(e)=>{
                    setCategory(e.target.value)
                    updateCurrentProducts([]);
                }}>
                    <option value="">All</option>
                    <option value="category/men's clothing">Men's clothing</option>
                    <option value="category/women's clothing">Women's clothing</option>
                    <option value="category/jewelery">Jewelery</option>
                    <option value="category/electronics">Electronics</option>
                </select></div>

                <div className="flex items-center gap-2">
                     <ListFilter 
                    size={16} />
                    <select 
                aria-label="search-product-by-category"
                className="text-sm border-2 border-myblack rounded-md p-1"
                name="" id="" onChange={(e)=>{
                    setSort(e.target.value)
                }}>
                    <option value="relevance">Relevance</option>
                    <option value="low">Low-to-High</option>
                    <option value="high">High-to-Low</option>
                    <option value="rating">Rating</option>
                </select></div>


        </nav>
        { loading && <Loading /> }
        { error && <Error error={error} /> }  
        { currentProducts && <section 
        className="my-8  grid gap-4 grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))]">
            { currentProducts.map((item)=>{
               return <div 
               key={item.id}
               className="rounded-xl bg-mygray py-8 px-4 gap-4 flex flex-col items-start"
               ><Product
               
                    favorite={favorite}
                    updateFavorite={updateFavorite}
                    truncate={true}
                    cartItems={cartItems}
                    updateCartItems={updateCartItems}
                    product={item} /></div>
            })}
        </section>
        }
        </div>
}