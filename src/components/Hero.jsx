import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Hero() {
    return (
        <section className="hero_area">
            <div className="bg-box">
                <img src="/img/hero-bg.jpg" alt="" />
            </div>
            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop={true}
                className="heroSwiper"
            >
                <SwiperSlide>
                    <div className="container">
                        <div className="hero_detail">
                            <h1>Fast Food Restaurant</h1>
                            <p>
                                Doloremque, itaque aperiam facilis rerum, commodi, est cuit
                                libero inventore distinctio ratione cumque esse.
                            </p>
                            <div className="btn-box">
                                <a href="#" className="btn1">Order Now</a>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    );
}

export default Hero;