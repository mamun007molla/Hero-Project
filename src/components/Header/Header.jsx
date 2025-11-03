import React from "react";
import { NavLink, useNavigate } from "react-router";
import logoImg from '../../assets/logo.png'
import git from '../../assets/fi_2111432.png'

const Header = () => {
  
    const navigate=useNavigate()
    const links=<>
          <NavLink to="/" style={({isActive})=>({color:isActive?'#632EE3':''})}><li className='m-2 font-medium '>Home</li></NavLink>
           <NavLink to="/apps" style={({isActive})=>({color:isActive?'#632EE3':''})}> <li className='m-2 font-medium'>Apps</li></NavLink>
           <NavLink to="/installation" style={({isActive})=>({color:isActive?'#632EE3':''})}> <li className='m-2  font-semibold'>Installation</li></NavLink>
        </>
    
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex gap-2.5 items-center" onClick={()=>navigate('/')} >
            <img className="w-10" src={logoImg} alt=""/>
        <a className=" text-xl text-[#632EE3]">HERO.IO</a>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          
          {links}
        </ul>
      </div>
      <div className="navbar-end ">
        <a href="https://github.com/mamun007molla" target="blank" className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white "><img src={git} alt="" /> Contribute</a>
      </div>
    </div>
  );
};

export default Header;
