import React, { useEffect, useState } from "react";
import "./banner.css";
import movieData from '../data/movieData.json'
import MovieContent from "../components/MovieContent";
import MovieDate from "../components/MovieDate";
import PlayBtn from "../components/PlayBtn";
import MovieSwiper from "../components/MovieSwiper";


const Banner = () => {
  const [movies, setMovies] = useState([]);

  // const fetchData = () => {
  //   fetch("http://localhost:3000/movieData")
  //     .then((res) => res.json())
  //     .then((data) => setMovies(data))
  //     .catch((e) => console.log(e.message));
  // };

  useEffect(() => {
    // fetchData();
    setMovies(movieData.movieData)
  }, []);

  const handleSlideChange = (id) => {
    const newMovies = movies.map((movie) => {
      movie.active = false;
      if (movie._id === id) {
        movie.active = true;
      }
      return movie;
    });
    setMovies(newMovies);
  };

  return (
    <div className="banner">
      {movies &&
        movies.length > 0 &&
        movies.filter((movie) => movie.active).map((movie) => (
          <div className="movie activeMovie" key={movie._id}>
            <img
              src={movie.bgImg}
              alt="Background Image"
              className={`bgImg ${movie.active ? "active" : ""}`}
            />
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-6 col-md-12">
                  <MovieContent movie={movie} />
                </div>
                <div className="col-lg-6 col-md-12 d-flex flex-column align-items-lg-end align-items-center mt-lg-0 mt-4">
                  <MovieDate movie={movie} />
                  <PlayBtn movie={movie} />
                </div>
              </div>
            </div>
            
            {/* Swiper Wrapper for proper positioning */}
            <div className="movie-swiper-container">
              <MovieSwiper slides={movies} slideChange={handleSlideChange} />
            </div>
          </div>
        ))}
    </div>
  );
};

export default Banner;