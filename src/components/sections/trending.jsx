import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';


import '../../style/modules/trending.css';

const TrendingNow = () => {
  return (
    <div className="trending-section">

      <h2 className="trending-title">Trending Now</h2>

      <Swiper
        slidesPerView={4}
        spaceBetween={10}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="Swiper"
      >

        <SwiperSlide>
          <img src="/images/trendingimg/img1.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img2.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img3.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img4.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img5.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img6.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img7.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img8.jpg" alt="movie" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="/images/trendingimg/img9.jpg" alt="movie" />
        </SwiperSlide>

      </Swiper>
    </div>
  );
};
console.log( TrendingNow)

export default TrendingNow;
