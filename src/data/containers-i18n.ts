import type { Locale } from "@/i18n/config";
import { defaultLocale } from "@/i18n/config";
import {
  CONTAINER_MODELS,
  type ContainerCategoryId,
  type ContainerModel,
} from "@/data/containers";

type ModelCopy = Pick<
  ContainerModel,
  "name" | "subtitle" | "tagline" | "description" | "areaLabel" | "lengthLabel" | "features" | "idealFor"
> & {
  imageAlts: string[];
  specs: { label: string; value: string }[];
};

const CATEGORY_COPY: Record<
  Locale,
  Record<ContainerCategoryId, { title: string; text: string }>
> = {
  fr: {
    home: {
      title: "Container Home",
      text: "Maisons containers pour habiter, louer ou recevoir.",
    },
    studio: {
      title: "Container Studio",
      text: "Studios compacts ou extensibles, prêts à installer.",
    },
    office: {
      title: "Container Office",
      text: "Bureaux containers autonomes pour l'activité professionnelle.",
    },
  },
  pt: {
    home: {
      title: "Container Home",
      text: "Casas contentor para habitar, arrendar ou receber.",
    },
    studio: {
      title: "Container Studio",
      text: "Estúdios compactos ou expansíveis, prontos a instalar.",
    },
    office: {
      title: "Container Office",
      text: "Escritórios contentor autónomos para a atividade profissional.",
    },
  },
  en: {
    home: {
      title: "Container Home",
      text: "Container homes to live in, rent or host.",
    },
    studio: {
      title: "Container Studio",
      text: "Compact or expandable studios, ready to install.",
    },
    office: {
      title: "Container Office",
      text: "Self-contained container offices for professional use.",
    },
  },
};

const MODEL_COPY: Record<Exclude<Locale, "fr">, Record<string, ModelCopy>> = {
  pt: {
    "container-home-40-pieds": {
      name: "Container Home 40 pés",
      subtitle: "Casa contentor 40 pés",
      tagline: "Uma casa completa, pronta a viver.",
      description:
        "O Container Home 40 pés oferece uma verdadeira habitação: cozinha equipada, sala, quarto e casa de banho. Estrutura marítima transformada, grandes vãos envidraçados e acabamentos contemporâneos — para viver, arrendar ou receber.",
      areaLabel: "40 pés",
      lengthLabel: "40 pés",
      features: [
        "Cozinha equipada",
        "Casa de banho completa",
        "Grandes vãos envidraçados",
        "Acabamentos contemporâneos",
      ],
      idealFor: ["Residência", "Arrendamento sazonal", "Casa de hóspedes", "Terreno privado"],
      imageAlts: [
        "Container Home 40 pés com terraço num jardim",
        "Container Home 40 pés, vista do terraço e da sala",
        "Container Home 40 pés, portas abertas e fechadas",
        "Sala do Container Home 40 pés aberta para a paisagem",
        "Sala e mesa do Container Home 40 pés",
        "Cozinha equipada do Container Home 40 pés",
        "Cozinha e circulação do Container Home 40 pés",
        "Bancada e forno do Container Home 40 pés",
        "Casa de banho do Container Home 40 pés",
        "Lavatório e espelho do Container Home 40 pés",
        "Quarto do Container Home 40 pés",
        "Estrutura de 40 pés em oficina, portas cargo abertas",
        "Contentor de 40 pés preto, portas cargo",
      ],
      specs: [
        { label: "Formato", value: "40 pés" },
        { label: "Uso", value: "Habitação" },
        { label: "Espaços", value: "Cozinha, sala, quarto, casa de banho" },
        { label: "Preço", value: "54 000 € TTC" },
      ],
    },
    "container-studio-expandable": {
      name: "Container Studio Expandable",
      subtitle: "Estúdio contentor expansível",
      tagline: "26 m² que se abrem para a paisagem.",
      description:
        "O Container Studio Expandable abre-se para oferecer 26 m² luminosos, com fachada envidraçada, cozinha e zona de estar. Compacto quando fechado, generoso quando aberto — ideal como estúdio de jardim, alojamento ou espaço autónomo.",
      areaLabel: "26 m²",
      lengthLabel: "Expandable",
      features: [
        "Estrutura expansível",
        "Fachada totalmente envidraçada",
        "Cozinha integrada",
        "Transporte compacto",
      ],
      idealFor: ["Estúdio de jardim", "Alojamento", "Escritório de apoio", "Glamping"],
      imageAlts: [
        "Container Studio Expandable aberto num jardim",
        "Container Studio Expandable aberto, fachada envidraçada",
        "Container Studio Expandable fechado",
        "Interior do Container Studio Expandable",
        "Cozinha do Container Studio Expandable",
      ],
      specs: [
        { label: "Área", value: "26 m²" },
        { label: "Tipo", value: "Expandable" },
        { label: "Uso", value: "Estúdio" },
        { label: "Preço", value: "25 000 € TTC" },
      ],
    },
    "container-studio-20-pieds": {
      name: "Container Studio 20 pés",
      subtitle: "Estúdio contentor 20 pés",
      tagline: "15 m² autónomos, prontos a instalar.",
      description:
        "O Container Studio 20 pés concentra 15 m² habitáveis num formato marítimo compacto. Grandes portas envidraçadas, interior equipado e instalação rápida — para um estúdio de jardim, um alojamento ou um espaço independente.",
      areaLabel: "15 m²",
      lengthLabel: "20 pés",
      features: [
        "Formato compacto 20 pés",
        "Portas envidraçadas",
        "Interior equipado",
        "Instalação rápida",
      ],
      idealFor: ["Estúdio de jardim", "Glamping", "Hotel", "Alojamento independente"],
      imageAlts: [
        "Container Studio 20 pés, portas abertas para o interior",
        "Contentores estúdio usados em jardim, glamping e hotel",
      ],
      specs: [
        { label: "Formato", value: "20 pés" },
        { label: "Área", value: "15 m²" },
        { label: "Uso", value: "Estúdio" },
        { label: "Preço", value: "32 000 € TTC" },
      ],
    },
    "container-office-40-pieds": {
      name: "Escritório Contentor 40 pés",
      subtitle: "Escritório contentor 40 pés",
      tagline: "32 m² de trabalho, chave na mão.",
      description:
        "O Escritório Contentor 40 pés cria 32 m² de escritórios luminosos, com postos de trabalho, arrumos e grandes vãos. Uma solução autónoma para estaleiro, empresa ou espaço profissional independente.",
      areaLabel: "32 m²",
      lengthLabel: "40 pés",
      features: [
        "32 m² de área útil",
        "Postos de trabalho",
        "Grandes vãos envidraçados",
        "Espaço profissional autónomo",
      ],
      idealFor: ["Estaleiros", "Empresas", "Oficinas", "Espaços de coworking"],
      imageAlts: [
        "Interior do Escritório Contentor 40 pés",
        "Postos de trabalho do Escritório Contentor 40 pés",
      ],
      specs: [
        { label: "Formato", value: "40 pés" },
        { label: "Área", value: "32 m²" },
        { label: "Uso", value: "Escritório" },
        { label: "Preço", value: "45 000 € TTC" },
      ],
    },
  },
  en: {
    "container-home-40-pieds": {
      name: "40 ft Container Home",
      subtitle: "40 ft container house",
      tagline: "A complete home, ready to live in.",
      description:
        "The 40 ft Container Home is a full dwelling: fitted kitchen, living room, bedroom and bathroom. A converted shipping container with large glazed openings and contemporary finishes — to live in, rent or host.",
      areaLabel: "40 ft",
      lengthLabel: "40 ft",
      features: [
        "Fitted kitchen",
        "Full bathroom",
        "Large glazed openings",
        "Contemporary finishes",
      ],
      idealFor: ["Residence", "Seasonal rental", "Guest house", "Private plot"],
      imageAlts: [
        "40 ft Container Home with terrace in a garden",
        "40 ft Container Home, terrace and living room view",
        "40 ft Container Home, open and closed cargo doors",
        "40 ft Container Home living room open to the landscape",
        "40 ft Container Home lounge and dining table",
        "Fitted kitchen of the 40 ft Container Home",
        "Kitchen and circulation of the 40 ft Container Home",
        "Worktop and oven of the 40 ft Container Home",
        "Bathroom of the 40 ft Container Home",
        "Basin and mirror of the 40 ft Container Home",
        "Bedroom of the 40 ft Container Home",
        "40 ft structure in the workshop, cargo doors open",
        "Black 40 ft container, cargo doors",
      ],
      specs: [
        { label: "Format", value: "40 ft" },
        { label: "Use", value: "Dwelling" },
        { label: "Rooms", value: "Kitchen, living room, bedroom, bathroom" },
        { label: "Price", value: "€54,000 incl. VAT" },
      ],
    },
    "container-studio-expandable": {
      name: "Expandable Container Studio",
      subtitle: "Expandable container studio",
      tagline: "26 m² that open onto the landscape.",
      description:
        "The Expandable Container Studio unfolds to offer 26 m² of light, with a glazed facade, kitchen and living space. Compact when closed, generous when open — ideal as a garden studio, lodging or independent living space.",
      areaLabel: "26 m²",
      lengthLabel: "Expandable",
      features: [
        "Expandable structure",
        "Fully glazed facade",
        "Integrated kitchen",
        "Compact transport",
      ],
      idealFor: ["Garden studio", "Lodging", "Occasional office", "Glamping"],
      imageAlts: [
        "Expandable Container Studio open in a garden",
        "Expandable Container Studio open, glazed facade",
        "Expandable Container Studio closed",
        "Interior of the Expandable Container Studio",
        "Kitchen of the Expandable Container Studio",
      ],
      specs: [
        { label: "Area", value: "26 m²" },
        { label: "Type", value: "Expandable" },
        { label: "Use", value: "Studio" },
        { label: "Price", value: "€25,000 incl. VAT" },
      ],
    },
    "container-studio-20-pieds": {
      name: "20 ft Container Studio",
      subtitle: "20 ft container studio",
      tagline: "15 m², self-contained and ready to install.",
      description:
        "The 20 ft Container Studio fits 15 m² of living space into a compact shipping format. Large glazed doors, a fitted interior and fast installation — for a garden studio, lodging or an independent space.",
      areaLabel: "15 m²",
      lengthLabel: "20 ft",
      features: [
        "Compact 20 ft format",
        "Glazed doors",
        "Fitted interior",
        "Fast installation",
      ],
      idealFor: ["Garden studio", "Glamping", "Hotel", "Independent lodging"],
      imageAlts: [
        "20 ft Container Studio, doors open onto the interior",
        "Studio containers used as garden studio, glamping and hotel",
      ],
      specs: [
        { label: "Format", value: "20 ft" },
        { label: "Area", value: "15 m²" },
        { label: "Use", value: "Studio" },
        { label: "Price", value: "€32,000 incl. VAT" },
      ],
    },
    "container-office-40-pieds": {
      name: "40 ft Container Office",
      subtitle: "40 ft container office",
      tagline: "32 m² of workspace, turnkey.",
      description:
        "The 40 ft Container Office creates 32 m² of bright workspace, with desks, storage and large windows. A self-contained solution for sites, companies or an independent professional space.",
      areaLabel: "32 m²",
      lengthLabel: "40 ft",
      features: [
        "32 m² of usable area",
        "Workstations",
        "Large glazed openings",
        "Self-contained professional space",
      ],
      idealFor: ["Construction sites", "Companies", "Workshops", "Coworking spaces"],
      imageAlts: [
        "Interior of the 40 ft Container Office",
        "Workstations of the 40 ft Container Office",
      ],
      specs: [
        { label: "Format", value: "40 ft" },
        { label: "Area", value: "32 m²" },
        { label: "Use", value: "Office" },
        { label: "Price", value: "€45,000 incl. VAT" },
      ],
    },
  },
};

function localizeModel(model: ContainerModel, locale: Locale): ContainerModel {
  if (locale === defaultLocale) return model;
  const copy = locale === "pt" || locale === "en" ? MODEL_COPY[locale][model.slug] : undefined;
  if (!copy) return model;

  return {
    ...model,
    name: copy.name,
    subtitle: copy.subtitle,
    tagline: copy.tagline,
    description: copy.description,
    areaLabel: copy.areaLabel,
    lengthLabel: copy.lengthLabel,
    features: copy.features,
    idealFor: copy.idealFor,
    specs: copy.specs,
    images: model.images.map((image, index) => ({
      ...image,
      alt: copy.imageAlts[index] ?? image.alt,
    })),
  };
}

export function getContainerModels(locale: Locale = defaultLocale): ContainerModel[] {
  return CONTAINER_MODELS.map((model) => localizeModel(model, locale));
}

export function getLocalizedContainerBySlug(
  slug: string,
  locale: Locale = defaultLocale,
): ContainerModel | undefined {
  const model = CONTAINER_MODELS.find((item) => item.slug === slug);
  return model ? localizeModel(model, locale) : undefined;
}

export function getContainerCategoryCopy(locale: Locale = defaultLocale) {
  return CATEGORY_COPY[locale] ?? CATEGORY_COPY[defaultLocale];
}
