import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../../redux/slices/movieSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
  const dispatch = useDispatch();
  const categoryName = category || "now_playing";
  const { movies, loading } = useSelector((state) => state.movies);
  const apiData = movies[categoryName] || [];
  const isLoading = loading[categoryName];

  useEffect(() => {
    if (!movies[categoryName]) {
      dispatch(fetchMovies(categoryName));
    }
  }, [categoryName, dispatch, movies]);





  return (
    <div className="mt-[50px] w-full mb-[30px]">
      <h2 className="mb-[8px] px-4">{title ? title : "Popular on Netflix"}</h2>

      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="flex flex-nowrap gap-[10px] px-4">
          {apiData.map((card, index) => (
            <Link key={index} to={`/player/${card.id}`} className="relative shrink-0 w-[240px]">
              <img
                src={`https://image.tmdb.org/t/p/w500/` + card.backdrop_path}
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
