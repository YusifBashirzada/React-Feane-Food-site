import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function Hero() {
    return (
        <Swiper
            modules={[Navigation]}
            navigation
            loop={true}
            className="heroSwiper"
        >
            <SwiperSlide>
                <div className="slide slide1">
                    <h1>Burger Menu</h1>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="slide slide2">
                    <h1>Pizza Menu</h1>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className="slide slide3">
                    <h1>Fries Menu</h1>
                </div>
            </SwiperSlide>
        </Swiper>
    );
}

export default Hero;