import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ContainerGallery } from "@/components/containers/ContainerGallery";
import { SiteHeader } from "@/components/SiteHeader";
import { formatContainerMeta, getContainerSlugs } from "@/data/containers";
import {
  getContainerCategoryCopy,
  getLocalizedContainerBySlug,
} from "@/data/containers-i18n";
import { formatModelPrice } from "@/data/models";
import { defaultLocale, isLocale } from "@/i18n/config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getContainerSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const raw = await getLocale();
  const locale = isLocale(raw) ? raw : defaultLocale;
  const model = getLocalizedContainerBySlug(slug, locale);
  if (!model) {
    const t = await getTranslations("containers");
    return { title: t("notFound") };
  }

  return {
    title: `${model.name} | Modulia`,
    description: model.description,
    openGraph: {
      title: `${model.name} | Modulia`,
      description: model.tagline,
      images: [{ url: model.heroImage }],
    },
  };
}

export default async function ContainerModelPage({ params }: PageProps) {
  const { slug } = await params;
  const t = await getTranslations("containers");
  const raw = await getLocale();
  const locale = isLocale(raw) ? raw : defaultLocale;
  const model = getLocalizedContainerBySlug(slug, locale);
  if (!model) notFound();

  const category = getContainerCategoryCopy(locale)[model.category];

  return (
    <div className="min-h-screen bg-luxury-papyrus">
      <SiteHeader variant="light" />

      <main className="pt-40">
        <section className="mx-auto max-w-7xl px-6 py-12">
          <Link
            href="/containers"
            className="font-ui text-xs uppercase tracking-wider text-luxury-muted transition hover:text-luxury-forest"
          >
            ← {t("backToCatalog")}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
            <ContainerGallery images={model.images} modelName={model.name} />

            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-luxury-forest">
                {category.title}
              </p>
              <h1 className="mt-3 font-serif text-4xl text-luxury-graphite sm:text-5xl">
                {model.name}
              </h1>
              <p className="mt-4 font-ui text-lg text-luxury-muted">{model.tagline}</p>
              <p className="mt-6 font-ui text-base leading-relaxed text-luxury-graphite/80">
                {model.description}
              </p>

              <p className="mt-8 font-serif text-3xl text-luxury-forest">
                {t("priceTtc", { price: formatModelPrice(model.priceFrom, locale) })}
              </p>
              <p className="mt-1 font-ui text-xs uppercase tracking-wider text-luxury-muted">
                {formatContainerMeta(model)}
              </p>

              <Link
                href="/#contact"
                className="mt-8 inline-block rounded-full bg-luxury-forest px-8 py-4 font-ui text-xs uppercase tracking-[0.18em] text-white transition hover:bg-luxury-forest-dark"
              >
                {t("ctaDevis")}
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-luxury-stone/60 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3">
            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-luxury-forest">
                {t("specsEyebrow")}
              </p>
              <h2 className="mt-3 font-serif text-2xl text-luxury-graphite">{t("specsTitle")}</h2>
              <dl className="mt-6 space-y-4">
                {model.specs.map((spec) => (
                  <div key={spec.label} className="border-t border-luxury-stone/70 pt-3">
                    <dt className="font-ui text-[10px] uppercase tracking-wider text-luxury-muted">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-ui text-sm text-luxury-graphite">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-luxury-forest">
                {t("featuresEyebrow")}
              </p>
              <h2 className="mt-3 font-serif text-2xl text-luxury-graphite">{t("featuresTitle")}</h2>
              <ul className="mt-6 space-y-3">
                {model.features.map((feature) => (
                  <li key={feature} className="font-ui text-sm text-luxury-graphite">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-luxury-forest">
                {t("idealEyebrow")}
              </p>
              <h2 className="mt-3 font-serif text-2xl text-luxury-graphite">{t("idealTitle")}</h2>
              <ul className="mt-6 space-y-3">
                {model.idealFor.map((item) => (
                  <li key={item} className="font-ui text-sm text-luxury-graphite">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
