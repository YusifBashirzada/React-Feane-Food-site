import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Swiper stillərini mütləq daxil et
import "swiper/css";
import "swiper/css/navigation";

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Says Our Customers</h2>

        <Swiper
          modules={[Navigation, Autoplay]}
          // Şəkildəki sarı oxları bura bağlayırıq:
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          autoplay={{ delay: 3000 }}
          spaceBetween={30}
          slidesPerView={2}
          loop={true} // Sonsuz döngü
          breakpoints={{
            0: { slidesPerView: 1 },
            992: { slidesPerView: 2 },
          }}
          className="testimonial-swiper"
        >
          {/* SLIDE 1 */}
          <SwiperSlide>
            <div className="testimonial-box">
              <div className="testimonial-card">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam
                </p>
                <h4>Moana Michell</h4>
                <span>magna aliqua</span>
              </div>
              <div className="client-img">
                <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="client" />
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 2 */}
          <SwiperSlide>
            <div className="testimonial-box">
              <div className="testimonial-card">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam
                </p>
                <h4>Mike Hamell</h4>
                <span>magna aliqua</span>
              </div>
              <div className="client-img">
                <img src="https://randomuser.me/api/portraits/men/2.jpg" alt="client" />
              </div>
            </div>
          </SwiperSlide>
          
          {/* SLIDE 3 (Yoxlamaq üçün əlavə) */}
          <SwiperSlide>
            <div className="testimonial-box">
              <div className="testimonial-card">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <h4>Sarah Jenkins</h4>
                <span>magna aliqua</span>
              </div>
              <div className="client-img">
                <img src="https://randomuser.me/api/portraits/women/3.jpg" alt="client" />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Şəkildəki sarı naviqasiya düymələri */}
        <div className="slider-btns">
          <button className="prev-btn">
            <FiChevronLeft />
          </button>
          <button className="next-btn">
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;