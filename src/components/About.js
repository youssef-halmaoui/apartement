import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface py-12 sm:py-stack-lg">
      <div className="mx-auto max-w-3xl px-margin-mobile text-center">
        <span className="text-label-md text-secondary uppercase tracking-[0.2em]">
          {t("about.label")}
        </span>
        <h2 className="font-headline-md text-2xl sm:text-headline-md mt-3 mb-6 sm:mb-stack-md leading-tight">
          {t("about.title")}
        </h2>
        <p className="text-secondary text-base sm:text-body-lg leading-relaxed">
          {t("about.text")}
        </p>
      </div>
    </section>
  );
}
