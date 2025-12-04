import React from "react";
import amazon from "../assets/brands/amazon.png";
import vector from "../assets/brands/amazon_vector.png";
import casio from "../assets/brands/casio.png";
import monstar from "../assets/brands/moonstar.png";
import randstar from "../assets/brands/randstad.png";
import star from "../assets/brands/star.png";
import people from "../assets/brands/start_people.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, FreeMode } from "swiper/modules";
const Brands = () => {
  const data = [amazon, vector, casio, monstar, randstar, star, people];
  return (
    <div>
      <div className="my-20">
        <Swiper
                  modules={[Autoplay, FreeMode]}
        freeMode={true}
        freeModeMomentum={false}
        slidesPerView={6}
        loop={true}
        speed={5000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        >
          {data.map((i) => (
            <SwiperSlide>
              <img src={i} alt="" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Brands;
