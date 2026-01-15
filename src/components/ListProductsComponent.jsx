import React from 'react'
import './ListProductsComponent.css';



function ListProductsComponent({product}) {

    
  return (
    <div  className='myProducts'>
        <div>
      <img src={product.thumbnail} alt="" />
      <h1>{product.title}</h1>

    </div>
    
    <div className='price'>  
      <h1>${product.price}</h1>
    </div>
   
    </div>
  )
}

export default ListProductsComponent