import React, { useEffect, useState } from "react";
import "./schedule.css";
import Card from "../components/Card";
import movieData from '../data/movieData.json'

function Schedule() {
  const filterList = [
    {
      _id: 1,
      name: "All",
      active: true,
    },
    {
      _id: 2,
      name: "Romance",
      active: false,
    },
    {
      _id: 3,
      name: "Action",
      active: false,
    },
    {
      _id: 4,
      name: "Thriller",
      active: false,
    },
    {
      _id: 5,
      name: "Horror",
      active: false,
    },
    {
      _id: 6,
      name: "Adventure",
      active: false,
    },
  ];

  const [data, setData] = useState([]);
  const [movies, setMovies] = useState([]);
  const [filters, setFilters] = useState(filterList);

  // const fetchData = () => {
  //   fetch("http://localhost:3000/movieData")
  //     .then((res) => res.json())
  //     .then((data) => setData(data))
  //     .catch((e) => console.log(e.message));
  // };

  useEffect(() => {
    // fetchData();
    setData(movieData.movieData)
  }, []);

  useEffect(() => {
    setMovies(data);
  }, [data]);

  const handleFilterMovie = (category) => {
    setFilters(
      filters.map((filter) => {
        filter.active = false;
        if (filter.name === category) {
          filter.active = true;
        }
        return filter;
      })
    );

    if (category === "All") {
      setMovies(data);
      return;
    }
    setMovies(data.filter((movie) => movie.category === category));
  };

  return (
    <section className="schedule" id="schedule">
      <div className="container-fluid">
        <div className="row">
          <div className="section-title">Opening this week</div>
        </div>
        <div className="row">
          <ul className="filters">
            {filters.map((filter) => (
              <li
                key={filter._id}
                className={`${filter.active ? "active" : undefined}`}
                onClick={() => {
                  handleFilterMovie(filter.name);
                }}
              >
                {filter.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="row mt-5">
          {movies &&
            movies.length > 0 &&
            movies.map((movie) => <Card movie={movie} key={movie._id} />)}
        </div>
      </div>
    </section>
  );
}

export default Schedule;
