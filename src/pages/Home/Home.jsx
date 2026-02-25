import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from "../../assets/hero_banner.jpg"
import hero_title from "../../assets/hero_title.png"
import play_icon from "../../assets/play_icon.png"
import info_icon from "../../assets/info_icon.png"
import TitleCards from '@/components/TitleCards/TitleCards'
import cards_data from '@/assets/cards/Cards_data'
import Fotter from '@/components/Fotter/Fotter'
import { useParams } from 'react-router-dom'

const Home = () => {
  const params = useParams()
  console.log("params",params)
  return (
    <div className=''>
      <Navbar />
      <div className="relative">
        <img src={hero_banner} alt=""
          className=" w-full [mask-image:linear-gradient(to_right,transparent,black_75%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)] "
        // className='w-full'
        />
        <div className="absolute bottom-0 left-0 right-0 pl-20">

          <img src={hero_title} className='w-[90%] max-w-[420px] mb-[30px]' />
          <p className='max-w-[700px] bold  text-[17px] mb-[20px]'> Discovring his ties to a secret ancient order , a young man living in
            modern Isanbul embarks on a quest to save the city from an immortal enemy.
          </p>
          <div className="flex gap-[10px] mb-[50px]">
            <button className="inline-flex items-center text-black gap-[10px] px-[20px] py-[8px] bg-white rounded-[4px] hover:bg-[#ffffffbf]">
              <img src={play_icon} className="w-[25px] h-[25px] shrink-0" />
              Play
            </button>

            <button className="inline-flex items-center gap-[10px] px-[20px] hover:bg-[#6d6d6e66] py-[8px] bg-white/30 rounded-[4px]">
              <img src={info_icon} className="w-[25px] h-[25px] shrink-0" />
              More Info
            </button>

          </div>
          {/* <TitleCards /> */}
        </div>
      </div>

      <div className='morecards pl-20'>
        <TitleCards title="Blockbuster Movies" category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"}  />
        <TitleCards title={"Upcoming"} category={"upcoming"}  />
        <TitleCards title={"Top Pics for You"} category={"now_playing"}  />
      </div>
      <Fotter />
    </div>
  )
}

export default Home
