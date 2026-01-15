import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

function SingleProductComponent() {

    const [singleProduct, setSingleProduct] = useState({});

    useEffect(() =>{
        fetch('https://dummyjson.com/products/1')
        .then(res => res.json())
        .then((response) => {
            setSingleProduct(response);
            toast('Proizvod je stigao')
        });
    },[]);

  return (

    <div>
        <img src={singleProduct.thumbnail} alt=''/>
        <h2>{singleProduct.title}</h2>
    </div>
  );


}

export default SingleProductComponent