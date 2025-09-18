import React, { useState } from 'react'

const App = () => {
    const [date, setDate] = useState("")

    const handleSubmit = ()=>{
        console.log(date);
        alert("submitted")
        setDate("")
    }
  return (
    <div>
        <h1>Ngày sinh: {date}</h1>
        <input type="date" value={date} onChange={(e)=>{
            setDate(e.target.value)
        }}/>
        <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default App