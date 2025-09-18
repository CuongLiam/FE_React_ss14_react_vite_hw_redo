import React, { useState } from 'react'

const App = () => {
    const [date, setDate] = useState("")
    const [submittedDate, setSubmittedDate] = useState("") // hiển thị ngày sau khi nhấn submit

    const handleSubmit = ()=>{
        console.log(date);
        alert("submitted")
        setSubmittedDate(date)
        setDate("")
    }
  return (
    <div>
        <h1>Ngày sinh: {submittedDate}</h1>
        <input type="date" value={date} onChange={(e)=>{
            setDate(e.target.value)
        }}/>
        <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default App