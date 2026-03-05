import {
  AiPoweredTranslation,
  CertifiedTranslation,
  SpecialisedTranslation,
} from "../components/common/Icons";

export const TranslationData = [
  {
    svg: <SpecialisedTranslation />,
    heading: "Specialized Translations",
    infos: ["Context-aware", "Industry experts", "Technical accuracy"],
    desc: "Industry-specific translations by subject matter experts. We understand the nuances of technical, legal, medical, and financial terminology to ensure accuracy and context.",
  },
  {
    svg: <CertifiedTranslation />,
    heading: "Certified Translations",
    infos: ["Legally recognized", "Notarized options", "Fast turnaround "],
    desc: "Official translations with certification for legal validity. Perfect for immigration documents, academic credentials, business contracts, and government submissions.",
  },
  {
    svg: <AiPoweredTranslation />,
    heading: "AI-Powered Translations",
    infos: ["Human review", "Machine learning", "Scalable solutions"],
    desc: "Leverage cutting-edge AI technology combined with human expertise for rapid, cost-effective translations. Ideal for large-volume content and real-time needs.",
  },
];
