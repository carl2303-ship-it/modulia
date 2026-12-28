import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTAINER_CATEGORIES, formatContainerMeta } from "@/data/containers";
import {
  getContainerCategoryCopy,
  getContainerModels,
} from "@/data/containers-i18n";
import { formatModelPrice } from "@/data/models";
import { defaultLocale, isLocale } from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("containers");
  return {
    title: `${t("title")} | Modulia`,
    description: t("intro"),
  };
}

export default async function ContainersPage() {
  const t = await getTranslations("containers");
  const raw = await getLocale();
  const locale = isLocale(raw) ? raw : defaultLocale;
  const models = getContainerModels(locale);
  const categories = getContainerCategoryCopy(locale);

  return (
    <div className="min-h-screen bg-luxury-papyrus">
      <SiteHeader variant="light" />

      <main className="pt-40">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <p className="font-ui text-[10px] uppercase tracking-[0.35em] text-luxury-forest">
            {t("eyebrow")}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl text-luxury-graphite sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl font-ui text-lg leading-relaxed text-luxury-muted">
            {t("intro")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {CONTAINER_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`#${category.slug}`}
                className="rounded-full border border-luxury-stone bg-white px-6 py-3 font-ui text-xs uppercase tracking-wider text-luxury-graphite transition hover:border-luxury-forest hover:text-luxury-forest"
              >
                {categories[category.id].title}
              </Link>
            ))}
          </div>
        </section>

        {CONTAINER_CATEGORIES.map((category) => {
          const categoryModels = models.filter((model) => model.category === category.id);
          return (
            <section
              key={category.id}
              id={category.slug}
              className="scroll-mt-28 border-t border-luxury-stone/60 py-16"
            >
              <div className="mx-auto max-w-7xl px-6">
                <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-luxury-forest">
                  {t("categoryEyebrow")}
                </p>
                <h2 className="mt-3 font-serif text-3xl text-luxury-graphite sm:text-4xl">
                  {categories[category.id].title}
                </h2>
                <p className="mt-3 max-w-2xl font-ui text-sm leading-relaxed text-luxury-muted">
                  {categories[category.id].text}
                </p>

                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  {categoryModels.map((model) => (
                    <Link
                      key={model.slug}
                      href={`/containers/${model.slug}`}
                      className="group overflow-hidden rounded-3xl border border-luxury-stone/70 bg-white shadow-luxury-sm transition hover:border-luxury-forest"
                    >
                      <div className="relative aspect-[16/10] bg-luxury-stone">
                        <Image
                          src={model.heroImage}
                          alt={model.images[0]?.alt ?? model.name}
                          fill
                          className="object-cover transition duration-700 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <div className="p-6 sm:p-8">
                        <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-luxury-muted">
                          {formatContainerMeta(model)}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl text-luxury-graphite">
                          {model.name}
                        </h3>
                        <p className="mt-2 font-ui text-sm text-luxury-muted">{model.tagline}</p>
                        <p className="mt-5 font-ui text-sm font-medium text-luxury-forest">
                          {t("priceTtc", {
                            price: formatModelPrice(model.priceFrom, locale),
                          })}
                        </p>
                        <span className="mt-4 inline-block font-ui text-[11px] uppercase tracking-wider text-luxury-graphite">
                          {t("seeModel")} →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="overflow-hidden rounded-3xl bg-luxury-graphite p-10 text-center lg:p-16">
            <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-luxury-forest">
              {t("ctaEyebrow")}
            </p>
            <h2 className="mt-4 font-serif text-3xl text-white lg:text-4xl">{t("ctaTitle")}</h2>
            <p className="mx-auto mt-4 max-w-lg font-ui text-sm text-white/60">{t("ctaText")}</p>
            <Link
              href="/#contact"
              className="mt-8 inline-block rounded-full bg-luxury-forest px-8 py-4 font-ui text-xs uppercase tracking-[0.18em] text-white transition hover:bg-luxury-forest-dark"
            >
              {t("ctaDevis")}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
