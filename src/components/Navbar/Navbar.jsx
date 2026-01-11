import React, { useEffect, useRef, useState } from "react"
import logo from "../../assets/logo.png"
import search_icon from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { logout } from "@/firebase"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const Navbar = () => {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navref.current.classList.add("nav-dark")
      } else {
        navref.current.classList.remove("nav-dark")
      }
    })
  }, [])
  const navref = useRef()
  return (
    <div
      ref={navref}
      className="
        fixed top-0 left-0
        w-full
        flex justify-between items-center
        z-50
        px-10 py-4
        text-[#e5e5e5]
        bg-gradient-to-b from-black/70 to-transparent
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-6 ">
        <img src={logo} alt="Logo" className="h-[45px] md:[25px] sm:[20px]" />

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

        {/* PROFILE DROPDOWN (HOVER) */}
        {/* <DropdownMenu open={open} onOpenChange={setOpen}> */}
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <div
              className="flex items-center gap-2 cursor-pointer"
            // onMouseEnter={() => setOpen(true)}
            // onMouseLeave={() => setOpen(false)}
            >
              <img
                src={profile_img}
                alt="Profile"
                className="h-8 w-8 rounded"
              />
              <img
                src={caret_icon}
                alt="Caret"
                className={`h-3 transition-transform duration-200 ${open ? "rotate-180" : ""
                  }`}
              />
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="
              bg-black
              text-white
              border border-white/10
              w-48
              animate-in fade-in zoom-in-95
            "
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <DropdownMenuItem
              onClick={() => {
                logout()
              }}
              className="cursor-pointer text-underline hover:bg-white/10">
              Sign out of Netflix
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default Navbar
