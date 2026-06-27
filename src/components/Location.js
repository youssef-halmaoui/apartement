import { useLanguage } from "../context/LanguageContext";

export default function Location() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface py-12 sm:py-stack-lg">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop text-center">
        <span className="text-label-md text-secondary uppercase tracking-[0.2em]">
          {t("location.label")}
        </span>
        <h2 className="font-headline-md text-2xl sm:text-headline-md mt-3 mb-8 sm:mb-10 leading-tight">
          {t("location.title")}
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-sm">
          <iframe
            title="Location Map"
            className="h-64 sm:h-80 md:h-[400px] w-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217780.92744942447!2d-8.124427310490468!3d31.50842346323591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb0!2sMarrakech%2C%20Morocco!5e0!3m2!1sen!2s!4v1"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
