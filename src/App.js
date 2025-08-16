import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [productName, setProductName] = useState("");
  const [products, setProducts] = useState([]);
  
  
  const handleDelete = (index) => {
    const newProducts = products.filter((_, i) => i !== index);
    setProducts(newProducts);
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if(productName.trim()==='') return;
    setProducts([...products, productName]);
    setProductName("");
  };



  return (
    <div className="App">
      <form id="form">
        <input
          type="text"
          placeholder="Enter product name"
          value={productName}
          onChange={(e)=>setProductName(e.target.value)}
        />
        <button onClick={handleSubmit}>
          Add Product
        </button>
      </form>
      <div className="products">
        <h2>Product List</h2>
        {products.map((product,index) => (
          <div key={index} className="product">
            <h3>{product}</h3>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;