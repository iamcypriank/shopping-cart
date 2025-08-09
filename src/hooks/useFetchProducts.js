import { useState,useEffect  } from "react";

export function useFetchProducts(category=''){
    const [products, setProducts ] = useState(null);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);
    const url = `https://fakestoreapi.com/products/${category}`;

    useEffect(()=>{
        setError(null);
        setLoading(true);
        setProducts(null);
        
        const fetchProduct = async (url) =>{
            try{
                const response= await fetch(url);
                if(!response.ok) throw Error(response.status);
                const data = await response.json();
                setProducts(data);
            }catch(err){
                setError(err.status || err.message);
            }finally{
                setLoading(false);
            }
        };

       fetchProduct(url);
        
    },[url])

    return { products , error , loading };
}