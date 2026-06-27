import { FaWifi, FaParking, FaSnowflake, FaMapMarkedAlt } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <FaWifi size={24} />,
      title: t("whyChooseUs.handpicked"),
      desc: t("whyChooseUs.handpickedDesc"),
    },
    {
      icon: <FaParking size={24} />,
      title: t("whyChooseUs.concierge"),
      desc: t("whyChooseUs.conciergeDesc"),
    },
    {
      icon: <FaSnowflake size={24} />,
      title: t("whyChooseUs.secureBooking"),
      desc: t("whyChooseUs.secureBookingDesc"),
    },
    {
      icon: <FaMapMarkedAlt size={24} />,
      title: t("whyChooseUs.greatLocation"),
      desc: t("whyChooseUs.greatLocationDesc"),
    },
  ];

  return (
    <section id="why-choose-us" className="bg-surface-container py-12 sm:py-stack-lg">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop text-center">
        <span className="text-label-md text-secondary uppercase tracking-[0.2em]">
          {t("whyChooseUs.label")}
        </span>
        <h2 className="font-headline-md text-2xl sm:text-headline-md mt-3 mb-8 sm:mb-stack-md leading-tight">
          {t("whyChooseUs.title")}
        </h2>
        <div className="grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div key={index}>
              <div className="mx-auto mb-4 sm:mb-6 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                <span className="text-primary text-xl sm:text-2xl">{item.icon}</span>
              </div>
              <h3 className="font-title-lg text-base sm:text-title-lg mb-2 sm:mb-3">{item.title}</h3>
              <p className="text-secondary text-sm sm:text-body-md px-2 sm:px-0">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
