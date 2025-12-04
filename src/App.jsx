import { Fragment } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from './pages/productDetails'
import ProductLists from './pages/productList'
import CardList from './pages/cart'

function App() {

  return (
    <Fragment>
      <Routes>
        <Route path='/product-details/:id' element={<ProductDetails/>}></Route>
        <Route path='/products' element={<ProductLists/>}></Route>
        <Route path='/cart' element={<CardList/>}></Route>
      </Routes>
    </Fragment>
  )
}

export default App
