import { useContext } from "react";
import { ShoppingCartContext } from "../../context";


function Cart(){
    const {cartItems} = useContext(ShoppingCartContext);
    return <>

    </>
}
export default Cart;