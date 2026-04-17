import React from 'react'
import { Link } from 'react-router-dom'
import Contact from './Contact'

const Navbar = () => {
  return (
    <div>
      
      <nav className="navbar navbar-expand-lg navbar-light ">
        
  <div className="container-fluid">
    {/* <img src={'tree.png'} alt="" className="img-fluid"height={40}width={60} /> */}
   <p className='text-light'>Sai Shubham Tours and Travels
</p>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <div className="justify-content-around d-flex m-auto mb-2 mb-lg-0">
        
        {/* <div className="nav-item ">
           <Link className="navbar-brand ps-3  text-white" to="/">  Home </Link>
        </div> */}
        <div className="nav-item ">
          <Link className="nav-link active text-white" aria-current="page" to='/'> Home </Link>
        </div>
        <div className="nav-item ">
          <Link className="nav-link active text-white" aria-current="page" to='/about'> About </Link>
        </div>
        <div className="nav-item">
          <Link className="nav-link active text-white" aria-current="page" to='/gallery'> Gallery </Link>
        </div>
        <div className="nav-item">
          <Link className="nav-link active text-white" aria-current="page" to='/services'> Services </Link>
        </div>
        <div className="nav-item">
          <Link className="nav-link active  text-white" aria-current="page" to='/cpntact'> Contact </Link>
        </div>
        <div className="nav-item">
          <Link className="nav-link active  text-white" aria-current="page" to='/cpntact'> <button className='button1'>Book now</button> </Link>
        </div>
       
       
       
      </div>
    
    </div>
  </div>
</nav>
<div>
</div>

    </div>
  )
}

export default Navbar
