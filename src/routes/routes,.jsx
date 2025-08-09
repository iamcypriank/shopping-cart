import { Children } from "react";
import App from "../App";
import Home from "../components/pages/Home";
import Error from "../components/pages/Error";
import Cart from "../components/pages/Cart";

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
            }
        ]

    },
    
]

export default routes;