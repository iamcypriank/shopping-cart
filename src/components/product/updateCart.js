//createItemForCart
const createItem = (quantity,product)=>{
    let total  = quantity * product.price;
    total = total.toFixed(2);
        return {
            quantity,
            total,
            id : product.id,
            product
    }
}

const updateCart = ( quantity , cartItems , product , inCart=false )=>{
    let totalQuantity=quantity;
    const prev = cartItems.cart.find((item)=>{
        return item.id==product.id;
     })


    if(!inCart){
        if(prev) {
        if((prev.quantity+quantity)>20){
            totalQuantity=20;
        }else{
            totalQuantity +=prev.quantity;
        }
    } 
    }
        
        const cartItem = createItem(totalQuantity,product);
        
        let updatedCart = cartItems.cart.filter((item)=>{
            return item.id!=product.id;
        })
        updatedCart = [...updatedCart,cartItem];
        let totalCartValue = updatedCart.reduce((total,item)=>{
            return total+item.total;
        },0)
        
        

        return {
            total : totalCartValue,
            cart : updatedCart
        }
}

export { updateCart };