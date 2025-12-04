

//Create the context
//Provide the state to the context
//Wrap the context in the root element 
//consume the context using useContext

import { createContext, useEffect ,useState} from "react";
import { useNavigate } from "react-router-dom";

export const ShoppingCartContext = createContext(null);

function ShoppingCartProvider({children}){
    
    const [loading,setLoading] = useState(false);
    const [listOfProducts,setListOfProducts] = useState([]);
    const [productDetails,setProductDetails] = useState(null);
    const [cartItems , setCartItems] = useState([]);

    const navigate = useNavigate();

    async function fetchingProducts(){
        setLoading(true);
        const apiResponse = await fetch('https://dummyjson.com/products');
        const res = await apiResponse.json();

        if(res && res?.products) {
            setListOfProducts(res.products);
        }
        setLoading(false);
    }

    function handleAddToCart(getCartItem){
        const cpyExistingCartItem = [...cartItems];
        //Yha pe check kr rahe hai ek ek cart item ke id ko aur jo cart me add hua hai item uske id se ki kahi wo phele se present toh nahi hai agar nahi toh -1 return hoga
        const findIndexofCurrentItem = cpyExistingCartItem.findIndex((cartItem)=> cartItem.id === getCartItem.id)

        if(findIndexofCurrentItem === -1) {
            cpyExistingCartItem.push({
                ...getCartItem,
                quantity : 1,
                totalPrice: getCartItem?.price,
            })
        }else{

        }
        // console.log(cpyExistingCartItem)
        setCartItems(cpyExistingCartItem);
        localStorage.setItem("cartItems",JSON.stringify(cpyExistingCartItem))
        navigate('/cart')
    }

    useEffect(()=>{
        fetchingProducts();
    },[])

    console.log(cartItems);

    return (
        <ShoppingCartContext.Provider
        value={{
            loading,
            listOfProducts,
            setLoading,
            productDetails,
            setProductDetails,cartItems,
            setCartItems,
            handleAddToCart
        }}
        >{children}</ShoppingCartContext.Provider>
    )
}

export default ShoppingCartProvider;