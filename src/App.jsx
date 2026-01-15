import { useEffect, useState } from "react"
import ListProductsComponent from "./components/ListProductsComponent";
import './App.css';
import { ToastContainer } from 'react-toastify';
import SingleProductComponent from "./components/SingleProductComponent";


function App() {

  const [isLoading, setIsLoading] = useState(false);
  const [allProducts,setAllProducts] = useState([])
 
  useEffect(() =>{

  fetch('https://dummyjson.com/products')
  .then(res => res.json())
  .then((data) => {
    setAllProducts(data.products)
    
    setIsLoading(true);
  });
  }, [])


  return (
    <>
      <div className="products">
      

        {/* {isLoading ? allProducts.map((product) => {
          return <ListProductsComponent key={product.id} product={product}/>
        }) : <h2 className="loading">LOADING...</h2>} */}

        <SingleProductComponent/>

        <ToastContainer/>


      </div>
    </>
  )
}

export default App