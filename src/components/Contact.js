import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-surface-container py-12 sm:py-stack-lg">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop text-center">
        <span className="text-label-md text-secondary uppercase tracking-[0.2em]">
          {t("contact.label")}
        </span>
        <h2 className="font-headline-md text-2xl sm:text-headline-md mt-3 mb-8 sm:mb-10 leading-tight">
          {t("contact.title")}
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <a
            href="https://instagram.com/halmaoui_youssef"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-on-primary font-semibold transition hover:scale-105"
          >
            <FaInstagram size={20} /> {t("contact.instagram")}
          </a>
          <a
            href="https://wa.me/212724284209"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-white font-semibold transition hover:scale-105"
          >
            <FaWhatsapp size={20} /> {t("contact.whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
