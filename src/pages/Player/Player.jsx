import React, { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchMovieVideos } from "../../redux/slices/movieSlice"
import back_arrow_icon from "../../assets/back_arrow_icon.png"

const Player = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { videos, loading } = useSelector((state) => state.movies)
  const videoList = videos[id] || []
  const isLoading = loading[id]

  useEffect(() => {
    if (!videos[id]) {
      dispatch(fetchMovieVideos(id))
    }
  }, [id, dispatch, videos])

  // ✅ Pick best video
  const trailer =
    videoList.find(
      (v) => v.type === "Trailer" && v.site === "YouTube"
    ) ||
    videoList.find(
      (v) => v.type === "Teaser" && v.site === "YouTube"
    )

  if (isLoading) {
    return (
      <div className="text-white flex items-center justify-center h-screen">
        Loading video...
      </div>
    )
  }

  if (!trailer) {
    return (
      <div className="text-white flex flex-col items-center justify-center h-screen">
        <p>Trailer not available</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-red-600 rounded"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="h-screen relative flex flex-col items-center justify-center bg-black">
      <img
        src={back_arrow_icon}
        alt="Back"
        onClick={() => navigate(-1)}
        className="w-8 h-8 absolute top-10 left-10 cursor-pointer"
      />

      <iframe
        className="w-[90%] h-[90vh] rounded-[10px]"
        src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1`}
        title={trailer.name}
        frameBorder="0"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />

      <div className="flex justify-between w-[90%] text-white mt-3">
        <p>{trailer.published_at?.slice(0, 10)}</p>
        <p>{trailer.name}</p>
        <p>{trailer.type}</p>
      </div>
    </div>
  )
}

export default Player
