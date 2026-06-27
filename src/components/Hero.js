import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

import "swiper/css";
import "swiper/css/effect-fade";

const images = [
  "/images/hero/1.jpg",
  "/images/hero/2.jpg",
  "/images/hero/3.jpg",
  "/images/hero/4.webp",
  "/images/hero/5.jpg",
  "/images/hero/6.jpg",
  "/images/hero/7.jpg",
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[70vh] min-h-[500px] sm:h-[80vh] lg:h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="h-full w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="h-full w-full bg-cover bg-center scale-105"
                style={{ backgroundImage: `url(${image})` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-margin-mobile text-center">
        <h1 className="font-display-lg text-3xl sm:text-display-lg-mobile lg:text-display-lg text-white mb-6 sm:mb-stack-md leading-tight">
          {t("hero.title")}
        </h1>

        <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row">
          <a
            href="#apartments"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-on-primary font-semibold transition hover:scale-105 w-full sm:w-auto justify-center"
          >
            {t("hero.viewProperties")}
            <span className="text-base sm:text-lg">→</span>
          </a>
          <a
            href="https://wa.me/212724284209"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass-effect px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-primary transition hover:scale-105 w-full sm:w-auto justify-center"
          >
            <FaWhatsapp size={18} />
            {t("hero.whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
