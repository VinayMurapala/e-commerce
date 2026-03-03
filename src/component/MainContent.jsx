import React, { useState } from 'react'
import '../App.css'

function MainContent() {

  const [result, setResult] = useState(null)

  function fetchProduct() {
    fetch("https://fakestoreapi.com/products")
      .then(res=>res.json())
      .then(json=>setResult(json))
  }

  fetchProduct();

  if(!result)
  return (
    <div className="main-content common">
      Data is loading...
    </div>
  )
  else
  return (
    <div className="main-content common">
      {result.map((pt)=>{
        return (
          <div className="card">
            <h4> {pt.title} </h4>
            <img src={pt.image} alt="product" />
            <p> ${pt.price} </p>
          </div>
        )
      })}
    </div>
  )
}

export default MainContent