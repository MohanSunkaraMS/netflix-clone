import React, { useEffect, useState } from "react"
import logo from "../../assets/logo.png"
import search_icon from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { useDispatch } from "react-redux"
import { logoutUser } from "../../redux/slices/authSlice"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const navigate =  useNavigate()
  
  useEffect(() => {
    const handleScroll = () => {
      setIsDark(window.scrollY >= 80)
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div
      className={`
        fixed top-0 left-0
        w-full
        flex justify-between items-center
        z-50
        px-10 py-4
        text-[#e5e5e5]
        transition-colors duration-300
        ${
          isDark
            ? "bg-black"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }
      `}
    >
      {/* LEFT */}
      <div className="flex items-center gap-6">
        <img
          src={logo}
          alt="Logo"
          className="h-[45px] md:h-[25px] sm:h-[20px]"
        />

        <ul className="hidden md:flex gap-4 text-sm">
          <li className="cursor-pointer hover:text-white">Home</li>
          <li className="cursor-pointer hover:text-white">TV Shows</li>
          <li className="cursor-pointer hover:text-white">Movies</li>
          <li className="cursor-pointer hover:text-white">New & Popular</li>
          <li className="cursor-pointer hover:text-white">My List</li>
          <li className="cursor-pointer hover:text-white">Languages</li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <img src={search_icon} alt="Search" className="h-5 cursor-pointer" />
        <img src={bell_icon} alt="Notifications" className="h-5 cursor-pointer" />

        {/* PROFILE DROPDOWN */}
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src={profile_img}
                alt="Profile"
                className="h-8 w-8 rounded"
              />
              <img
                src={caret_icon}
                alt="Caret"
                className={`h-3 transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="bg-black text-white border border-white/10 w-48"
          >
            <DropdownMenuItem
              onClick={() => dispatch(logoutUser())}
              className="cursor-pointer hover:bg-white/10"
            >
              Sign out of Netflix
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default Navbar
