import React, { useState } from 'react'

function Contact() {
const[set,setcount]=useState("")
const[wet,setwet]=useState("")

const handle=(e)=>{
e.preventDefault()
  console.log(set);
  console.log(wet)

}

  return (
    <div>
      <div className="container">
      <div className="login-box">
        <h2>Login</h2>
<form onSubmit={handle}>
        <input className="place" type="text" placeholder="Email" onChange={(e)=>setcount(e.target.value)} />
        <input className="place" type="password" placeholder="Password" onChange={(e)=>setwet(e.target.value)} /><br />
<input type='submit'value="submit"  ></input></form>
        <div className="options">
  <label className="remember">
    <input type="checkbox" />
    Remember Member
  </label>
  <span className="link">Forgot Password</span>
</div><br />
 

        <p>
          Don't have account? <span className="link">Register</span>
        </p>
      </div>
    </div>
    </div>
  )
}

export default Contact
