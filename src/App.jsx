import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import { useState } from "react";

function App() {
  
  const [ cartItems , updateCartItems ] =useState({
    total : 0,
    cart: []
  });

  const [ favorite , updateFavorite ] = useState([])

  let count = 0;
  count = cartItems.cart.reduce((total,item)=>{
    return total+item.quantity;
  },0)

  return (
    <div className="relative">
    <Header count={count} cartItems={cartItems} />
    <Outlet context={{ cartItems , updateCartItems, favorite , updateFavorite }}/>
    </div>
  )
}

export default App
