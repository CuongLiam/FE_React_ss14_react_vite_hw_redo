import React, { useState } from 'react'

const App = () => {
    const [color, setColor] = useState("")


    const handleSubmit = ()=>{
        console.log('submitted, color: ', color);
        alert("submitted")
        // setColor("")
    }

  return (
    <div>
        <h1>Color: {color}</h1>
        <h2>Form</h2>
        <input type="color" value={color} onChange={(e) =>{
            setColor(e.target.value)
        }}/>
        <button onClick={handleSubmit}>Submit</button>

    </div>
  )
}

export default App