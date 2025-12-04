

//Create the context
//Provide the state to the context
//Wrap the context in the root element 
//consume the context using useContext

import { createContext, useEffect ,useState} from "react";

export const ShoppingCartContext = createContext(null);

function ShoppingCartProvider({children}){

    const [listOfProducts,setListOfProducts] = useState([]);
    const [loading,setLoading] = useState(false);

    async function fetchingProducts(){
        setLoading(true);
        const apiResponse = await fetch('https://dummyjson.com/products');
        const res = await apiResponse.json();

        if(res && res?.products) {
            setListOfProducts(res.products);
        }
        setLoading(false);
    }

    useEffect(()=>{
        fetchingProducts();
    },[])

    return (
        <ShoppingCartContext.Provider
        value={{loading,listOfProducts}}
        >{children}</ShoppingCartContext.Provider>
    )
}

export default ShoppingCartProvider;