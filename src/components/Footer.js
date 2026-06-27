import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-surface border-t border-platinum py-10 sm:py-stack-lg">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between gap-8 md:gap-gutter">
        <div className="text-center md:text-left">
          <div className="font-display-lg text-headline-sm font-bold text-primary mb-4">
            LuxeStay
          </div>
          <p className="text-secondary max-w-xs body-md mx-auto md:mx-0">
            {t("footer.tagline")}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center sm:text-left">
          <div className="flex flex-col gap-3">
            <span className="font-bold text-primary mb-2">{t("footer.company")}</span>
            <span className="text-secondary text-label-md font-label-md cursor-default">{t("footer.privacy")}</span>
            <span className="text-secondary text-label-md font-label-md cursor-default">{t("footer.terms")}</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-bold text-primary mb-2">{t("footer.support")}</span>
            <span className="text-secondary text-label-md font-label-md cursor-default">{t("footer.contactUs")}</span>
            <span className="text-secondary text-label-md font-label-md cursor-default">{t("footer.careers")}</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-bold text-primary mb-2">{t("footer.social")}</span>
            <a className="text-secondary hover:text-primary transition-colors text-label-md font-label-md" href="https://instagram.com/halmaoui_youssef" target="_blank" rel="noopener noreferrer">{t("footer.instagram")}</a>
            <span className="text-secondary text-label-md font-label-md cursor-default">{t("footer.linkedin")}</span>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop mt-8 sm:mt-stack-md pt-6 sm:pt-8 border-t border-platinum/30 text-center">
        <p className="text-label-sm font-label-sm text-secondary">
          &copy; {new Date().getFullYear()} {t("footer.company")}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
