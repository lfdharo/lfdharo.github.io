const pageTitle = { es: "Luis Fernando D’Haro · Página personal", en: "Luis Fernando D’Haro · Personal website" };
const description = document.querySelector('meta[name="description"]');
const pageDescription = {
  es: description.content,
  en: "Personal website of Luis Fernando D’Haro, UPM professor and researcher in conversational AI, speech technology and dialogue evaluation.",
};
const textTranslations = Array.from(document.querySelectorAll("[data-en]"), (element) => ({
  element,
  es: element.textContent,
  en: element.dataset.en,
}));
const labelTranslations = Array.from(document.querySelectorAll("[data-en-label]"), (element) => ({
  element,
  es: element.getAttribute("aria-label"),
  en: element.dataset.enLabel,
}));
const imageTranslations = Array.from(document.querySelectorAll("[data-en-alt]"), (image) => ({
  image,
  es: image.alt,
  en: image.dataset.enAlt,
}));
const buttons = document.querySelectorAll("[data-language]");

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = pageTitle[language];
  description.content = pageDescription[language];
  textTranslations.forEach((translation) => {
    translation.element.textContent = translation[language];
  });
  labelTranslations.forEach((translation) => {
    translation.element.setAttribute("aria-label", translation[language]);
  });
  imageTranslations.forEach((translation) => {
    translation.image.alt = translation[language];
  });
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function languageFromURL() {
  return new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "es";
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    const url = new URL(window.location.href);
    if (language === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
    setLanguage(language);
  });
});

setLanguage(languageFromURL());
document.querySelector(".language").hidden = false;
