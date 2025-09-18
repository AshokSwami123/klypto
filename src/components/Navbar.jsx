import { useState } from "react";

import { FaBars, FaTimes } from 'react-icons/fa';

import Logo from "../assets/logo.png";
import call from "../assets/call.svg";
import user from "../assets/user.svg";
import {NavBarMenu} from "../data/data";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black p-4 flex justify-between items-center flex-wrap">
      {/* Logo */}
      <div className="flex items-center">
        <a href="/"></a><img src={Logo} alt="logo" />
      </div>

      {/* Desktop Menu */}
      <div className="md:flex hidden">
        <ul className=" flex items-center gap-8">
          {
            NavBarMenu.map((items) =>{
              return <li key={items.id}><a className="text-white uppercase font-semibold" href={items.link}>{items.title}</a></li>
            })
          }
        </ul>
      </div>

      {/* Right Section (Contact, Login, Sign Up) */}
      <div className="flex items-center space-x-4">
        <a className="md:flex hidden text-white items-center gap-2 font-semibold" href="tel:(833) 587-3637"><img src={call} alt="(833) 587-3637" />(833) 587-3637</a>
        <a className=" md:flex hidden text-white items-center gap-2 font-semibold" href="#"><img src={user} alt="Log in" />Log In</a>

        <a href="#" className="bg-[#5DD39E] text-black font-semibold px-4 py-2 rounded hover:bg-green-600">Sign up now</a>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>
      </div>

      

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden w-full mt-2 space-y-2">
          <ul className="">
            {
              NavBarMenu.map((items) =>{
                return <li key={items.id} className="my-2"><a className="text-white uppercase font-semibold " href={items.link}>{items.title}</a></li>
              })
            }
          </ul>
          <div className="flex flex-col space-y-2 mt-2">
            <a className="flex text-white items-center gap-2 font-semibold" href="tel:(833) 587-3637"><img src={call} alt="(833) 587-3637" />(833) 587-3637</a>
            <a className="flex text-white items-center gap-2 font-semibold" href="#"><img src={user} alt="Log in" />Log In</a>

            <a href="#" className="bg-[#5DD39E] font-semibold text-black px-4 py-2 rounded hover:bg-green-600 text-center">Sign up now</a>
              </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;