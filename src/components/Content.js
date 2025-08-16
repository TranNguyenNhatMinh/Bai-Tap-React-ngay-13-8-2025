import React from 'react'

const Content = () => {

    const handleClick = () => { 
        console.log("u click it");
    }


  return (
    <div>
      <button onClick={handleClick}>
        click
      </button>
    </div>
  )
}

export default Content
