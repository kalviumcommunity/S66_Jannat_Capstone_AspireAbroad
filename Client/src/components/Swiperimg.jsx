import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import image1 from '../assets/passport.webp';
import ausBg from '../assets/AustraliaBackground.webp';
import canBg from '../assets/CanadaBackground.webp';
import ukBg from '../assets/UKBackground.webp';
import usaBg from '../assets/USABackground.webp';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import '../Design/Swiperimg.css';

import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';

const slides = [
  { img: image1, title: 'Verified Passport & Visa Vault' },
  { img: canBg, title: 'Canada Express Entry & Study' },
  { img: ausBg, title: 'Australia Skilled Migration' },
  { img: ukBg, title: 'UK Graduate & Work Routes' },
  { img: usaBg, title: 'USA H-1B & Academic Visas' },
];

const Swiperimg = () => {
  return (
    <Swiper
      effect="coverflow"
      grabCursor
      centeredSlides
      slidesPerView="auto"
      autoplay={{ delay: 2800, disableOnInteraction: false }}
      coverflowEffect={{
        rotate: 35,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
      }}
      pagination={{ clickable: true }}
      modules={[EffectCoverflow, Pagination, Autoplay]}
      className="royal-swiper"
    >
      {slides.map((s, idx) => (
        <SwiperSlide key={idx} className="relative">
          <img src={s.img} alt={s.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-transparent to-transparent flex items-end p-4">
            <p className="text-xs font-bold tracking-wide text-[#F3D97D]">{s.title}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Swiperimg;
