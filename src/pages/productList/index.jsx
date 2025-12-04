import { useContext } from "react";
import { ShoppingCartContext } from "../../context";
import ProductTile from "../../components/productTile";


function ProductLists(){

    const {listOfProducts,loading} = useContext(ShoppingCartContext);

    if(loading) return <h3>Please Wait will Loading ...</h3>
    return <>
    <section className="py-12 bg-white sm:py-16 lg:py-20">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
            <div className="max-w-md mx-auto text-center"></div>
                <h2 className="text-3xl font-extralight text-gray-950 sm:text-4xl">
                    Our Featured Products
                </h2>
                <div className="grid grid-cols-2 gap-5 mt-10 lg:mt-16 lag:gap-8 lg:grid-cols-4 ">
                    
                {
                    listOfProducts && listOfProducts.length > 0 ?
                    listOfProducts.map((singleProduct)=>{
                        return <ProductTile 
                        key={singleProduct.id} 
                        singleProduct={singleProduct} />
                    })
                    : <h3>"No Products Available"</h3>
                }
                </div>
        </div>
    </section>
    </>
}
export default ProductLists;
