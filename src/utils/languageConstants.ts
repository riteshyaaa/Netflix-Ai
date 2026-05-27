interface LanguageStrings {
  search: string;
  gptPlaceholder: string;
}

const lang: Record<string, LanguageStrings> = {
  en: {
    search: "Search",
    gptPlaceholder: "What would you like to watch today?",
  },
  hi: {
    search: "खोज",
    gptPlaceholder: "आज आप क्या देखना चाहेंगे?",
  },
  es: {
    search: "Buscar",
    gptPlaceholder: "¿Qué te gustaría ver hoy?",
  },
};

export default lang;
