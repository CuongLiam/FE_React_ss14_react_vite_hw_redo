import React, { useState } from 'react'

export const App = () => {
    const [email, setEmail] = useState("")

    // const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
    //     setEmail(e.target.value)
    // }
    const handleSubmit = ()=>{
        console.log("email: ",email);
        alert("submitted")
        setEmail("")
    }
    
    console.log(email);
    
  return (
    <div>
        <h2>Form</h2>
        {/* <input type="email" value={email} onChange={handleChange}/> */}
        <input type="email" value={email} onChange={(e)=>{
            setEmail(e.target.value)
        }}/>
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default App
