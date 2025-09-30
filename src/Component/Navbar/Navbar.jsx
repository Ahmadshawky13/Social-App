import React, { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { UserContext } from '../../Context/UserContext'

export default function Navbar() {
  let {user , setUser }= useContext(UserContext)
  let navg = useNavigate()

  function Logout(){
    localStorage.removeItem("token")
    setUser(null)
    navg(`/login`)
  }  

  return (
<nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse text-white">
        <i className="fa-solid fa-users text-2xl"></i>
        <span className="self-center text-xl font-semibold whitespace-nowrap">Social App</span>
    </Link>
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300" aria-controls="navbar-default" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 rounded-lg bg-blue-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:bg-transparent">
        {
        user ?  
        <> 
        <li>
            <NavLink 
              to="profile" 
              className="block py-1 px-3 text-white text-sm transition-colors duration-200 rounded-md hover:bg-blue-400 hover:text-white"
            >
              profile
            </NavLink>
          </li>

<li>
            <NavLink 
              to="Editprofile" 
              className="block py-1 px-3 text-white text-sm transition-colors duration-200 rounded-md hover:bg-blue-400 hover:text-white"
            >
              Editprofile
            </NavLink>
          </li>

        <li>
          <div className="flex items-center gap-4 text-white">
              <img className="w-10 h-10 rounded-full border-2 border-white" src={user.photo} alt=""/>
              <div className="font-medium flex items-center gap-3">
                  <span>Hello {user.name}</span>
                  <button 
                    onClick={Logout} 
                    className="p-2 rounded-full border border-white hover:bg-white hover:text-red-600 transition-colors duration-200"
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket text-sm"></i>
                  </button>
              </div>
          </div>
        </li> 
        </>
        : 
        <>
          <li>
            <NavLink 
              to="login" 
              className="block py-1 px-3 text-white text-sm transition-colors duration-200 rounded-md hover:bg-blue-400 hover:text-white"
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="register" 
              className="block py-1 px-3 text-white text-sm transition-colors duration-200 rounded-md hover:bg-blue-400 hover:text-white"
            >
              Register
            </NavLink>
          </li>
        </>
        }
      </ul>
    </div>
  </div>
</nav>
  )
}
