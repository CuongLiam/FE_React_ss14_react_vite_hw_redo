import React, { useState } from 'react'

const App = () => {
    const [range, setRange] = useState("")

    const handleSubmit = ()=>{
        console.log(range,"%");
        alert("submitted")
        setRange("")
    }
  return (
    <div>
        <h1>Tiến độ hoàn thành: {range}%</h1>
        <input type="range" value={range} onChange={(e)=>{
            setRange(e.target.value)
        }}/>
        <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default App