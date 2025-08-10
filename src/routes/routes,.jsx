import { Children } from "react";
import App from "../App";
import Home from "../components/pages/Home";
import Error from "../components/pages/Error";
import Cart from "../components/pages/Cart";
import Shop from "../components/pages/Shop";
import ProductPage from "../components/pages/ProductPage";


const routes =[
    {
        path : '/',
        element : <App />,
        errorElement : <Error />,
        children : [
            {
                index : true,
                element : <Home />
            },
            {
                path : '/cart',
                element : <Cart />
            },
            {
                path : '/shop',
                element : <Shop />
            },
            {
                path:'/product/:slug',
                element : <ProductPage />
            }
        ]

    },
    
]

export default routes;