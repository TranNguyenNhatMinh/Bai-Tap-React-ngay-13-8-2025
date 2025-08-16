import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
  return (
   <div>
      <h1>Product</h1>
      <Link to='/'>Home</Link>
      <Link to='/products'>Product</Link>
      <Link to='/detail'>Detail</Link>
    </div>
  )
}

export default Product
