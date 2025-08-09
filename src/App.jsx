import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import { useState } from "react";

function App() {
  
  const [ cartItems , updateCartItems ] =useState({
    total : 0,
    cart: []
  });

  const [ favorite , updateFavorite ] = useState([])



  return (
    <div >
    <Header  cartItems={cartItems} />
    <Outlet context={{ cartItems , updateCartItems, favorite , updateFavorite }}/>
    </div>
  )
}

export default App
