import React, { useEffect, useState } from "react";
import "./trend.css";
import movieData from '../data/movieData.json'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";
import TrendCard from "../components/TrendCard";

function Trend() {
  const [slides, setSlides] = useState([]);
  // const fetchData = () => {
  //   fetch("http://localhost:3000/movieData")
  //     .then((res) => res.json())
  //     .then((data) => setSlides(data))
  //     .catch((e) => console.log(e.message));
  // };

  useEffect(() => {
    // fetchData();
    setSlides(movieData.movieData)
  }, []);

  return (
    <section id="trend" className="trend">
      <div className="container-fluid">
        <div className="row">
          <div className="section-title">Coming soon</div>
        </div>
        <div className="row">
          <Swiper
            breakpoint={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              480: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              640: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
              992: {
                slidesPerView: 6,
                spaceBetween: 30,
              },
            }}
            spaceBetween={30}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            modules={[Autoplay]}
            className="trendSwiper"
          >
            {slides &&
              slides.length > 0 &&
              slides.map((slide) => (
                <SwiperSlide key={slide._id}>
                  <TrendCard slide={slide} />
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Trend;
