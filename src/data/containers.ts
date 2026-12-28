import type { ModelSpec } from "@/data/models";

export type ContainerCategoryId = "home" | "studio" | "office";

export type ContainerImage = {
  src: string;
  alt: string;
};

export type ContainerModel = {
  slug: string;
  category: ContainerCategoryId;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  priceFrom: number;
  areaLabel: string;
  lengthLabel: string;
  heroImage: string;
  images: ContainerImage[];
  specs: ModelSpec[];
  features: string[];
  idealFor: string[];
};

export const CONTAINER_CATEGORIES: {
  id: ContainerCategoryId;
  slug: string;
}[] = [
  { id: "home", slug: "home" },
  { id: "studio", slug: "studio" },
  { id: "office", slug: "office" },
];

export const CONTAINER_MODELS: ContainerModel[] = [
  {
    slug: "container-home-40-pieds",
    category: "home",
    name: "Container Home 40 pieds",
    subtitle: "Maison container 40 pieds",
    tagline: "Une maison complète, prête à vivre.",
    description:
      "Le Container Home 40 pieds offre un vrai logement : cuisine équipée, salon, chambre et salle de bain. Structure maritime transformée, grandes baies vitrées et finitions contemporaines — pour habiter, louer ou recevoir.",
    priceFrom: 54000,
    areaLabel: "40 pieds",
    lengthLabel: "40 pieds",
    heroImage: "/containers/home-40ft-01.jpg",
    images: [
      { src: "/containers/home-40ft-01.jpg", alt: "Container Home 40 pieds avec terrasse dans un jardin" },
      { src: "/containers/home-40ft-02.jpg", alt: "Container Home 40 pieds, vue terrasse et salon" },
      { src: "/containers/home-40ft-03.jpg", alt: "Container Home 40 pieds, portes ouvertes et fermées" },
      { src: "/containers/home-40ft-06.jpg", alt: "Salon du Container Home 40 pieds ouvert sur le paysage" },
      { src: "/containers/home-40ft-07.jpg", alt: "Séjour et table du Container Home 40 pieds" },
      { src: "/containers/home-40ft-08.jpg", alt: "Cuisine équipée du Container Home 40 pieds" },
      { src: "/containers/home-40ft-09.jpg", alt: "Cuisine et circulation du Container Home 40 pieds" },
      { src: "/containers/home-40ft-10.jpg", alt: "Plan de travail et four du Container Home 40 pieds" },
      { src: "/containers/home-40ft-11.jpg", alt: "Salle de bain du Container Home 40 pieds" },
      { src: "/containers/home-40ft-12.jpg", alt: "Vasque et miroir du Container Home 40 pieds" },
      { src: "/containers/home-40ft-13.jpg", alt: "Chambre du Container Home 40 pieds" },
      { src: "/containers/home-40ft-04.jpg", alt: "Structure 40 pieds en atelier, portes cargo ouvertes" },
      { src: "/containers/home-40ft-05.jpg", alt: "Container 40 pieds noir, portes cargo" },
    ],
    specs: [
      { label: "Format", value: "40 pieds" },
      { label: "Usage", value: "Habitation" },
      { label: "Espaces", value: "Cuisine, salon, chambre, salle de bain" },
      { label: "Prix", value: "54 000 € TTC" },
    ],
    features: [
      "Cuisine équipée",
      "Salle de bain complète",
      "Grandes baies vitrées",
      "Finitions contemporaines",
    ],
    idealFor: ["Résidence", "Location saisonnière", "Maison d'amis", "Terrain privé"],
  },
  {
    slug: "container-studio-expandable",
    category: "studio",
    name: "Container Studio Expandable",
    subtitle: "Studio container extensible",
    tagline: "26 m² qui s'ouvrent sur le paysage.",
    description:
      "Le Container Studio Expandable se déploie pour offrir 26 m² lumineux, avec façade vitrée, cuisine et espace de vie. Compact fermé, généreux une fois ouvert — idéal en studio de jardin, hébergement ou pièce de vie autonome.",
    priceFrom: 25000,
    areaLabel: "26 m²",
    lengthLabel: "Expandable",
    heroImage: "/containers/studio-expandable-02.jpg",
    images: [
      { src: "/containers/studio-expandable-02.jpg", alt: "Container Studio Expandable ouvert dans un jardin" },
      { src: "/containers/studio-expandable-01.jpg", alt: "Container Studio Expandable ouvert, façade vitrée" },
      { src: "/containers/studio-expandable-03.jpg", alt: "Container Studio Expandable fermé" },
      { src: "/containers/studio-expandable-04.jpg", alt: "Intérieur du Container Studio Expandable" },
      { src: "/containers/studio-expandable-05.jpg", alt: "Cuisine du Container Studio Expandable" },
    ],
    specs: [
      { label: "Surface", value: "26 m²" },
      { label: "Type", value: "Expandable" },
      { label: "Usage", value: "Studio" },
      { label: "Prix", value: "25 000 € TTC" },
    ],
    features: [
      "Structure extensible",
      "Façade entièrement vitrée",
      "Cuisine intégrée",
      "Transport compact",
    ],
    idealFor: ["Studio de jardin", "Hébergement", "Bureau d'appoint", "Glamping"],
  },
  {
    slug: "container-studio-20-pieds",
    category: "studio",
    name: "Container Studio 20 pieds",
    subtitle: "Studio container 20 pieds",
    tagline: "15 m² autonomes, prêts à installer.",
    description:
      "Le Container Studio 20 pieds concentre 15 m² habitables dans un format maritime compact. Grandes portes vitrées, intérieur aménagé et installation rapide — pour un studio de jardin, un hébergement ou un espace indépendant.",
    priceFrom: 32000,
    areaLabel: "15 m²",
    lengthLabel: "20 pieds",
    heroImage: "/containers/studio-20ft-01.jpg",
    images: [
      { src: "/containers/studio-20ft-01.jpg", alt: "Container Studio 20 pieds, portes ouvertes sur l'intérieur" },
      { src: "/containers/studio-20ft-02.jpg", alt: "Containers studio utilisés en jardin, glamping et hôtel" },
    ],
    specs: [
      { label: "Format", value: "20 pieds" },
      { label: "Surface", value: "15 m²" },
      { label: "Usage", value: "Studio" },
      { label: "Prix", value: "32 000 € TTC" },
    ],
    features: [
      "Format compact 20 pieds",
      "Portes vitrées",
      "Intérieur aménagé",
      "Installation rapide",
    ],
    idealFor: ["Studio de jardin", "Glamping", "Hôtel", "Hébergement indépendant"],
  },
  {
    slug: "container-office-40-pieds",
    category: "office",
    name: "Bureau Container 40 pieds",
    subtitle: "Bureau container 40 pieds",
    tagline: "32 m² de travail, clé en main.",
    description:
      "Le Bureau Container 40 pieds crée 32 m² de bureaux lumineux, avec postes de travail, rangements et grandes baies. Une solution autonome pour chantier, entreprise ou espace professionnel indépendant.",
    priceFrom: 45000,
    areaLabel: "32 m²",
    lengthLabel: "40 pieds",
    heroImage: "/containers/office-40ft-01.jpg",
    images: [
      { src: "/containers/office-40ft-01.jpg", alt: "Intérieur du Bureau Container 40 pieds" },
      { src: "/containers/office-40ft-02.jpg", alt: "Postes de travail du Bureau Container 40 pieds" },
    ],
    specs: [
      { label: "Format", value: "40 pieds" },
      { label: "Surface", value: "32 m²" },
      { label: "Usage", value: "Bureau" },
      { label: "Prix", value: "45 000 € TTC" },
    ],
    features: [
      "32 m² de surface utile",
      "Postes de travail",
      "Grandes baies vitrées",
      "Espace professionnel autonome",
    ],
    idealFor: ["Chantiers", "Entreprises", "Ateliers", "Espaces de coworking"],
  },
];

export function getContainerBySlug(slug: string): ContainerModel | undefined {
  return CONTAINER_MODELS.find((model) => model.slug === slug);
}

export function getContainerSlugs(): string[] {
  return CONTAINER_MODELS.map((model) => model.slug);
}

export function getContainersByCategory(category: ContainerCategoryId): ContainerModel[] {
  return CONTAINER_MODELS.filter((model) => model.category === category);
}

export function formatContainerMeta(model: Pick<ContainerModel, "lengthLabel" | "areaLabel">): string {
  return model.lengthLabel === model.areaLabel
    ? model.lengthLabel
    : `${model.lengthLabel} · ${model.areaLabel}`;
}
