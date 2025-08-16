import React from 'react'
import { Link } from 'react-router-dom'

const Detail = () => {
  return (
    <div>
      <div>
      <h1>Detail</h1>
      <Link to='/'>Home</Link>
      <Link to='/products'>Product</Link>
      <Link to='/detail'>Detail</Link>
    </div>
    </div>
  )
}

export default Detail
