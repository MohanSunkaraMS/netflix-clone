import React, { useEffect, useState } from "react";
import cards_data from "@/assets/cards/Cards_data";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
const [apiData,setApiData] = useState([])
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjOWFlMTU1OGY1ZDk2ZWFhMDQ0YTFlOWEyMTcwMTNiOCIsIm5iZiI6MTc2NzYwNjY5My43MTksInN1YiI6IjY5NWI4OWE1MDM3NDMzZDE1YmMzNzU2YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7AZrugfs6Y6GZxpdcYl6EoaETmvD3xf4x0_txLqcSNw'
    }
  };


  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));
  },[])
  return (
    <div className="mt-[50px] w-full mb-[30px]">
      <h2 className="mb-[8px] px-4">{title ? title : "Popular on Netflix"}</h2>

      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="flex flex-nowrap gap-[10px] px-4">
          {apiData.map((card, index) => (
            <Link key={index} to={`/player/${card.id}`} className="relative shrink-0 w-[240px]">
              <img
                src={`https://image.tmdb.org/t/p/w500/`+card.backdrop_path}
                alt={card.original_title}
                className="w-full rounded-[4px]"
              />
              <p className="absolute bottom-2 right-2 text-sm">
                {card.original_title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TitleCards;
