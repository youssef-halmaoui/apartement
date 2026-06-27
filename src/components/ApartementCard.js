import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function ApartementCard({ apartment }) {
  const { t } = useLanguage();

  return (
    <Link to={`/apartment/${apartment.id}`} className="group block cursor-pointer">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-lg transition-all duration-300">
        <div
          className="h-full w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url(${apartment.images[0]})` }}
        />
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-primary text-white px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-label-sm font-label-sm">
          {t("card.newListing")}
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-title-lg text-base sm:text-title-lg leading-tight">{apartment.title}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <span className="text-yellow-500 text-xs sm:text-sm">★</span>
            <span className="text-label-md text-xs sm:text-sm font-label-md">{apartment.rating}</span>
          </div>
        </div>
        <p className="text-secondary text-sm sm:text-body-md">{t("card.luxuryApartment")}</p>
        <p className="text-primary font-bold text-base sm:text-body-lg mt-2">
          {apartment.price.replace("MAD", "MAD")}
          {" "}
          <span className="font-normal text-secondary text-sm">{t("card.perNight")}</span>
        </p>
      </div>
    </Link>
  );
}
