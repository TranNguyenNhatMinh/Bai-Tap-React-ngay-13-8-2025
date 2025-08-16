import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <Link to='/'>Home</Link>
      <Link to='/products'>Product</Link>
      <Link to='/detail'>Detail</Link>

    </div>
  )
}

export default Home
