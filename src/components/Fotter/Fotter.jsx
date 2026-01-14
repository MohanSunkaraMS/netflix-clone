import React from 'react'
import youtube_icon from "../../assets/youtube_icon.png"
import twitter_icon from "../../assets/twitter_icon.png"
import instagram_icon from "../../assets/instagram_icon.png"
import facebook_icon from "../../assets/facebook_icon.png"

const Fotter = () => {
  return (
    <div className="py-[30px] px-[7%] mx-auto">
      <div className='flex gap-[20px] my-10 mx-auto'>
        <img src={twitter_icon} className='w-[30px] cursor-pointer' />
        <img src={instagram_icon} className='w-[30px] cursor-pointer' />
        <img src={facebook_icon} className='w-[30px] cursor-pointer' />
        <img src={youtube_icon} className='w-[30px] cursor-pointer' />
      </div>
      <ul className='grid  grid-cols-4 list-none mb-[30px] gap-y-[15px] gap-x-[75px]' >
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li> <li>Cookie Preferences</li>
        <li>Corprate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='text-white  bold flex justify-center '>Netflix,<span className='text-gray-400'> @MohanSunkara</span> </p>
    </div>
  )
}

export default Fotter
