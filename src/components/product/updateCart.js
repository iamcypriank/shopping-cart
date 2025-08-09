//createItemForCart
function createItem(quantity,product){
    let total  = parseFloat(calcTotal(quantity,product.price))
        return {
            quantity,
            total,
            id : product.id,
            product
    }
}


//calculates total value of a product in cart
function calcTotal(quantity , price){
    let total  = quantity * price;
    total = total.toFixed(2);
    return total;
}


const updateCart = ( quantity , cartItems , product, inCart=false )=>{
    //determines cart quantity
    let totalQuantity=quantity;

    //check if similar item is already in cart
    let prev = cartItems.cart.find((item)=>{
        return item.id==product.id;
     })

    //checks how much is already in the cart - (this logic doesnt apply if in cart page) 
    if(!inCart){
        if(prev) {
            if((prev.quantity+quantity)>20){
                totalQuantity=20;
            }else{
                totalQuantity +=prev.quantity;
            }
        } 
    }

    const cartItem  = createItem(totalQuantity,product);
    
    


    let newItem = true;
    let newCart = cartItems.cart.map((item)=>{
        if(item.id==product.id){
            newItem=false;
            return cartItem;
        }
        return item;
    })

    if(newItem) newCart=[...newCart,cartItem]


    let totalCartValue = newCart.reduce((total,item)=>{
        return total + item.total
    },0);

    totalCartValue = parseFloat(totalCartValue.toFixed(2));

    return {
        total : totalCartValue,
        cart : newCart
    }
        
}

function deleteFromCart( cartItems, id){
    const updatedCart = cartItems.cart.filter((item)=> {
       if(id!=item.id) return item;  
    })

    let newTotal = updatedCart.reduce((total,item)=>{
        return total +item.total;
    },0)

    newTotal = parseFloat(newTotal.toFixed(2));

    return {
        total : newTotal,
        cart : updatedCart
    }
}




export { updateCart , deleteFromCart };