import React from 'react'
import { Link } from 'react-router-dom'
import Logo from "../../img/top.png"
import "./header.css"
import { FaCartArrowDown, FaRegHeart, FaSearch } from 'react-icons/fa'
function TopHeader() {
  return (
    <div className='top-header'>
            <div className="container">
              <Link className='logo' to="/"> <img src={Logo} alt="Logo" /></Link>
           

            <form action="" className='search-box'>
                <input type="text" name='search' placeholder='Search For Products'/>
                <button type='submit'> <FaSearch /> </button>
            </form> 

            <div className="header-icons">
                <div className="icon">
                <FaRegHeart />
                  <span className='count'>0</span>
                </div>
                <div className="icon">
                <FaCartArrowDown />
                  <span className='count'>0</span>
                </div>
            </div>

            </div>
    </div>
  )
}

export default TopHeader