import React, { useEffect, useState } from 'react'
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'


const Player = () => {
  const {id} = useParams();
  const navigate = useNavigate()
  const [apidata,setApiData] = useState({
    name:"",
    key:"",
    published_at:"",
    typeof:""
  })
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjOWFlMTU1OGY1ZDk2ZWFhMDQ0YTFlOWEyMTcwMTNiOCIsIm5iZiI6MTc2NzYwNjY5My43MTksInN1YiI6IjY5NWI4OWE1MDM3NDMzZDE1YmMzNzU2YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7AZrugfs6Y6GZxpdcYl6EoaETmvD3xf4x0_txLqcSNw'
  }
};

useEffect(() => {
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])


  return (
    <div className="h-full  relative flex flex-col items-center  justify-center ">
      <img
        src={back_arrow_icon}
        alt="Back"
        onClick={()=>{navigate(-2)}}
        className="w-8 h-8 absolute  top-10 left-10 width[50px] cursor-pointer mb-4"
      />

      <iframe
        className="w-[90%] h-[90vh] justify-between items-center rounded-[10px]"
        src={`https://www.youtube.com/embed/${apidata.key}`}
        title="trailer"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <div className='flex justify-between w-[90%] items-center'> 
        <p> {apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name} </p>
        <p>{apidata.type} </p>
      </div>
    </div>

  )
}

export default Player
