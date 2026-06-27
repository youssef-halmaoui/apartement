import { useParams, Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Autoplay } from "swiper/modules";
import { FaArrowLeft, FaWhatsapp, FaInstagram, FaWifi, FaParking, FaSnowflake, FaMapMarkedAlt, FaStar, FaUser, FaBed, FaBath } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { apartments } from "../data";
import ApartementCard from "../components/ApartementCard";
import { useLanguage } from "../context/LanguageContext";

const amenityIcon = (name) => {
  const icons = {
    "Free WiFi": <FaWifi />,
    "Private Parking": <FaParking />,
    "Air Conditioning": <FaSnowflake />,
    "Great Location": <FaMapMarkedAlt />,
  };
  return icons[name] || <FaMapMarkedAlt />;
};

const houseRuleIcons = {
  schedule: <FaMapMarkedAlt />,
  logout: <FaMapMarkedAlt />,
  smoke_free: <FaMapMarkedAlt />,
  pets: <FaMapMarkedAlt />,
};

export default function ApartementDetails() {
  const { id } = useParams();
  const apt = apartments.find((a) => a.id === Number(id));
  const others = apartments.filter((a) => a.id !== Number(id));
  const { t } = useLanguage();

  if (!apt) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-headline-md text-2xl sm:text-headline-md mb-4">{t("details.notFound")}</h2>
          <Link to="/" className="text-primary underline font-label-md">
            {t("details.goHome")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Gallery Section */}
      <section className="mt-0 sm:mt-4 px-0 sm:px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="rounded-none sm:rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] shadow-none sm:shadow-lg">
          <Swiper
            modules={[Navigation, EffectFade, Autoplay]}
            loop={true}
            slidesPerView={1}
            navigation={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="h-full w-full"
          >
            {apt.images.map((img, i) => (
              <SwiperSlide key={i}>
                <div
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Back Link */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-4 sm:pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors text-sm sm:text-base font-label-md"
        >
          <FaArrowLeft size={12} /> {t("details.back")}
        </Link>
      </div>

      {/* Main Content Grid */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 sm:py-stack-md grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter">
        {/* Left Column */}
        <article className="lg:col-span-8 space-y-6 sm:space-y-stack-md">
          {/* Header Info */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-secondary font-label-md text-xs sm:text-sm">
              <span className="font-label-md">{apt.locationLabel}</span>
              <span className="mx-1">•</span>
              <div className="flex items-center gap-1 text-on-surface font-semibold">
                <FaStar className="text-yellow-500" size={12} />
                <span>{apt.rating} ({apt.reviews} {t("details.reviews")})</span>
              </div>
            </div>

            <h1 className="font-display-lg text-2xl sm:text-headline-md lg:text-display-lg leading-tight">
              {apt.title}
            </h1>

            <div className="flex flex-wrap gap-2 sm:gap-4 pt-2">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-surface-container px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-label-md">
                <FaUser size={12} />
                <span>{apt.guests} {t(apt.guests === 1 ? "details.guest" : "details.guests")}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-surface-container px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-label-md">
                <FaBed size={12} />
                <span>{apt.bedrooms} {t(apt.bedrooms === 1 ? "details.bedroom" : "details.bedrooms")}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-surface-container px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-label-md">
                <FaBath size={12} />
                <span>{apt.bathrooms} {t(apt.bathrooms === 1 ? "details.bathroom" : "details.bathrooms")}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-label-md text-on-primary">
                {apt.price}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3 sm:space-y-4 border-t border-platinum pt-4 sm:pt-stack-sm">
            <h2 className="font-headline-sm text-lg sm:text-headline-sm">{t("details.aboutSpace")}</h2>
            <p className="text-base sm:text-body-lg text-secondary leading-relaxed">
              {apt.longDescription}
            </p>
          </div>

          {/* Amenities */}
          <div className="space-y-3 sm:space-y-4 border-t border-platinum pt-4 sm:pt-stack-sm">
            <h2 className="font-headline-sm text-lg sm:text-headline-sm">{t("details.amenities")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {apt.features.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3"
                >
                  <span className="text-primary shrink-0">{amenityIcon(f)}</span>
                  <span className="text-sm sm:text-body-md font-medium text-on-surface">{t("features." + f)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* House Rules */}
          <div className="space-y-3 sm:space-y-4 border-t border-platinum pt-4 sm:pt-stack-sm">
            <h2 className="font-headline-sm text-lg sm:text-headline-sm">{t("details.houseRules")}</h2>
            <ul className="space-y-2 sm:space-y-3">
              {apt.houseRules.map((rule, i) => (
                <li key={i} className="flex items-center gap-3 text-secondary text-sm sm:text-base">
                  <span className="text-primary shrink-0">{houseRuleIcons[rule.icon] || <FaMapMarkedAlt />}</span>
                  <span>{t("houseRules." + rule.text)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Map */}
          <div className="space-y-3 sm:space-y-4 border-t border-platinum pt-4 sm:pt-stack-sm">
            <h2 className="font-headline-sm text-lg sm:text-headline-sm">{t("details.location")}</h2>
            <div className="rounded-2xl overflow-hidden h-64 sm:h-80 shadow-sm border border-platinum">
              <iframe
                title={t("details.location")}
                className="h-full w-full"
                src={apt.location}
                loading="lazy"
                allowFullScreen
              />
            </div>
            <p className="font-label-md text-sm sm:text-base text-secondary">{apt.locationLabel}</p>
          </div>
        </article>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 relative">
          <div className="lg:sticky lg:top-28 space-y-4 sm:space-y-6 rounded-2xl bg-surface-container-low p-5 sm:p-6 shadow-sm border border-platinum">
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary">{apt.price}</p>
            </div>

            <div className="flex flex-col gap-2 sm:gap-3">
              <a
                href={apt.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition hover:scale-[1.02]"
              >
                <FaWhatsapp size={18} /> {t("details.bookWhatsapp")}
              </a>
              <a
                href={apt.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold text-on-primary transition hover:scale-[1.02]"
              >
                <FaInstagram size={18} /> {t("details.viewInstagram")}
              </a>
              <a
                href={apt.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-surface-container px-5 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold text-primary border border-platinum transition hover:scale-[1.02]"
              >
                <FaMapMarkedAlt size={16} /> {t("details.viewMaps")}
              </a>
            </div>

            <div className="flex items-center justify-center gap-1 text-xs sm:text-sm text-secondary">
              <FaStar className="text-yellow-500" size={12} />
              <span className="font-semibold text-on-surface">{apt.rating}</span>
              <span>({apt.reviews} {t("details.reviews")})</span>
            </div>
          </div>
        </aside>
      </main>

      {/* You Might Also Like */}
      {others.length > 0 && (
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 sm:py-stack-lg border-t border-platinum">
          <h2 className="font-headline-sm text-lg sm:text-headline-sm mb-4 sm:mb-stack-sm">
            {t("details.youMightAlso")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-gutter">
            {others.map((a) => (
              <ApartementCard key={a.id} apartment={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
