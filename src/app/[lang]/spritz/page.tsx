import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CocktailGrid, type CocktailLink } from "@/components/cocktail-grid";
import { listCocktails, type HydratedCocktail } from "@/lib/data";
import {
  abs,
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  jsonLdHtml,
  SITE_NAME,
} from "@/lib/seo";

const COPY = {
  en: {
    title: "Spritz Cocktails: Aperol Spritz & Sparkling Recipes",
    description:
      "Spritz cocktails follow one formula: 3 parts prosecco, 2 parts bitter aperitif, 1 part soda. The Aperol Spritz recipe with exact ratios, a make-ahead pitcher for 8, a zero-proof version, and sparkling cousins — Americano, Mimosa and French 75.",
    h1: "Spritz cocktails",
    intro:
      "A spritz is the simplest sparkling cocktail there is: sparkling wine, a bitter aperitif and soda, built over ice in a wine glass. The classic ratio is 3-2-1 — three parts prosecco, two parts bitter, one part soda — and the Aperol Spritz below follows it exactly: 90 ml prosecco, 60 ml Aperol, a splash of soda. Everything on this page is built from the recipes already on NIGHTCAP, with the same amounts the recipe pages show.",
    formulaHead: "The 3-2-1 spritz formula",
    formula:
      "Three parts prosecco, two parts bitter aperitif, one part soda. The wine brings the fizz, the bitter brings the flavour, the soda stretches it into a long, low-alcohol drink. Change the bitter and you change the spritz — Aperol is the sunny one, Campari the bitter one — but the ratio stays the same.",
    spritzHead: "The spritz on this site",
    pitcherHead: "Make a pitcher for 8",
    pitcher:
      "Multiply the single recipe by 8: 480 ml Aperol and 720 ml prosecco — a standard 750 ml bottle covers the wine with a little to spare. Stir the two together in a jug and chill. Pour over ice and add a splash of soda and an orange slice per glass. Keep the soda out of the jug, or it goes flat before the second round.",
    zeroProofHead: "Zero-proof spritz",
    zeroProof:
      "Swap 1:1 and nothing else changes: 60 ml of a non-alcoholic aperitif in place of the Aperol, 90 ml of non-alcoholic sparkling wine in place of the prosecco, the same splash of soda. The drink keeps its bitter-orange character because the flavour comes from the aperitif, not the alcohol. For more zero-proof classics, see the non-alcoholic cocktails page.",
    cousinsHead: "Sparkling cousins — not spritzes, same mood",
    cousinsIntro:
      "These three are not spritzes — no bitter aperitif, or no soda — but they are built the same way, over ice or topped with sparkling wine, and they sit on the same table. Each one links to its full recipe.",
    faqHead: "Frequently asked questions",
  },
  "zh-CN": {
    title: "斯普利茨鸡尾酒：阿佩罗气泡配方与气泡变奏",
    description:
      "斯普利茨只有一条公式：3 份普罗塞克、2 份苦味开胃酒、1 份苏打。阿佩罗气泡的精确配方、8 人份预调壶、零酒精版，以及气泡近亲——美国佬、含羞草与法式 75。",
    h1: "斯普利茨鸡尾酒",
    intro:
      "斯普利茨是最简单的气泡鸡尾酒：气泡酒、苦味开胃酒与苏打，在葡萄酒杯里加冰直接调制。经典比例是 3-2-1——3 份普罗塞克、2 份苦味酒、1 份苏打，本页的阿佩罗气泡正是这个比例：90 毫升普罗塞克、60 毫升阿佩罗、少许苏打。以下内容全部来自本站已有配方，用量与配方页一致。",
    formulaHead: "3-2-1 斯普利茨公式",
    formula:
      "3 份普罗塞克、2 份苦味开胃酒、1 份苏打。气泡酒负责气泡，苦味酒负责风味，苏打把它拉长成一杯低酒精的长饮。换一种苦味酒就换一种斯普利茨——阿佩罗是阳光的那一款，金巴利是更苦的那一款——比例不变。",
    spritzHead: "本站的斯普利茨",
    pitcherHead: "8 人份预调壶",
    pitcher:
      "单杯配方 ×8：480 毫升阿佩罗、720 毫升普罗塞克——一瓶标准 750 毫升普罗塞克刚好够用，还多一点。把两种酒在壶里搅匀、冷藏，喝的时候倒在冰上，每杯再加少许苏打和一片橙片。苏打不要提前加进壶里，会跑气。",
    zeroProofHead: "零酒精斯普利茨",
    zeroProof:
      "按 1:1 替换，其他什么都不用变：60 毫升无酒精开胃酒代替阿佩罗，90 毫升无酒精起泡酒代替普罗塞克，苏打照旧。苦橙风味还在，因为风味来自开胃酒，而不是酒精。更多零酒精经典见零酒精鸡尾酒页。",
    cousinsHead: "气泡近亲——不是斯普利茨，气氛一样",
    cousinsIntro:
      "这三款不是斯普利茨——有的没有苦味开胃酒，有的没有苏打——但做法一样，都是加冰调制或以气泡酒收尾，摆在同一张桌子上正合适。点开就是完整配方。",
    faqHead: "常见问题",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "zh-CN" ? "zh-CN" : "en";
  const copy = COPY[locale];
  const canonical = abs(`/${locale}/spritz`);
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        en: abs("/en/spritz"),
        "zh-CN": abs("/zh-CN/spritz"),
        "x-default": abs("/en/spritz"),
      },
    },
    openGraph: {
      type: "website",
      title: `${copy.title} · ${SITE_NAME}`,
      description: copy.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale === "zh-CN" ? "zh_CN" : "en_US",
      // Declaring openGraph on a page replaces the inherited object, so the
      // generated OG image has to be named explicitly.
      images: [abs(`/${locale}/opengraph-image`)],
    },
    twitter: { card: "summary", title: `${copy.title} · ${SITE_NAME}`, description: copy.description },
  };
}

const SPRITZ_ID = "aperol_spritz";
const COUSIN_IDS = ["americano", "mimosa", "french_75"];

export default async function SpritzPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === "zh-CN" ? "zh-CN" : "en";
  const copy = COPY[locale];

  const cocktails = (await listCocktails()).filter((c) => c.source === "classic");
  const byId = new Map(cocktails.map((c) => [c.id, c]));
  const spritz = byId.get(SPRITZ_ID);
  const cousins = COUSIN_IDS.map((id) => byId.get(id)).filter(
    (c): c is HydratedCocktail => Boolean(c),
  );

  const toLink = (c: HydratedCocktail): CocktailLink => ({
    id: c.id,
    name: locale === "zh-CN" ? c.nameZh : c.nameEn,
    imageUrl: c.imageUrl,
    emoji: c.ingredients[0]?.ingredient.emoji ?? "🍸",
  });
  const cousinLinks = cousins.map(toLink);
  const allLinks = [spritz, ...cousins]
    .filter((c): c is HydratedCocktail => Boolean(c))
    .map(toLink);

  const faq =
    locale === "zh-CN"
      ? [
          {
            question: "什么是斯普利茨鸡尾酒？",
            answer:
              "斯普利茨是气泡酒加苦味开胃酒和苏打、在葡萄酒杯里加冰调制的鸡尾酒。标准比例是 3 份普罗塞克、2 份苦味开胃酒、1 份苏打。",
          },
          {
            question: "阿佩罗气泡的比例是多少？",
            answer:
              "90 毫升普罗塞克、60 毫升阿佩罗、少许苏打，在葡萄酒杯里加冰调制，以橙片装饰。这就是单杯版的 3-2-1 比例，和阿佩罗气泡配方页上的用量一致。",
          },
          {
            question: "斯普利茨可以做无酒精版吗？",
            answer:
              "可以。60 毫升无酒精开胃酒代替阿佩罗，90 毫升无酒精起泡酒代替普罗塞克，苏打照旧。完整的零酒精经典清单见零酒精鸡尾酒页。",
          },
          {
            question: "聚会怎么批量做斯普利茨？",
            answer:
              "阿佩罗气泡 ×8：480 毫升阿佩罗加 720 毫升普罗塞克，在壶里搅匀冷藏；苏打和冰按杯加，这样才一直有气泡——千万别把苏打提前加进壶里。",
          },
        ]
      : [
          {
            question: "What is a spritz cocktail?",
            answer:
              "A spritz is sparkling wine lengthened with a bitter aperitif and soda, built over ice in a wine glass. The standard ratio is 3 parts prosecco, 2 parts bitter aperitif, 1 part soda.",
          },
          {
            question: "What is the ratio for an Aperol Spritz?",
            answer:
              "90 ml prosecco, 60 ml Aperol and a splash of soda, built over ice in a wine glass with an orange slice. That is the 3-2-1 ratio in a single glass — and it is the ratio on the Aperol Spritz recipe page.",
          },
          {
            question: "Can I make a spritz without alcohol?",
            answer:
              "Yes. Use 60 ml of a non-alcoholic aperitif instead of Aperol and 90 ml of non-alcoholic sparkling wine instead of prosecco, with the same splash of soda. The full list of zero-proof classics is on the non-alcoholic cocktails page.",
          },
          {
            question: "How do I make spritzes for a party?",
            answer:
              "Batch the Aperol Spritz by 8: 480 ml Aperol and 720 ml prosecco in a jug, chilled. Add soda and ice per glass so it stays fizzy — never batch the soda.",
          },
        ];

  return (
    <div className="container max-w-5xl pb-16 pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: locale === "zh-CN" ? "首页" : "Home", url: `/${locale}` },
              { name: copy.h1, url: `/${locale}/spritz` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            itemListJsonLd(allLinks.map((c) => ({ name: c.name, url: `/${locale}/cocktail/${c.id}` }))),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(faq)) }}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { label: locale === "zh-CN" ? "首页" : "Home", href: `/${locale}` },
            { label: copy.h1 },
          ]}
        />
      </div>

      <header>
        <h1 className="font-display text-4xl font-bold text-brand-cream sm:text-5xl">{copy.h1}</h1>
        <p className="mt-4 text-muted-foreground">{copy.intro}</p>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          <span className="mb-1 block font-display text-base font-semibold text-brand-cream">
            {copy.formulaHead}
          </span>
          {copy.formula}
        </p>
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          <span className="mb-1 block font-display text-base font-semibold text-brand-cream">
            {copy.pitcherHead}
          </span>
          {copy.pitcher}
        </p>
      </section>

      {spritz && (
        <section className="mt-8">
          <h2 className="font-display text-2xl font-bold text-brand-cream">{copy.spritzHead}</h2>
          <div className="mt-4 rounded-xl border border-border bg-card p-5">
            <Link
              href={`/${locale}/cocktail/${spritz.id}`}
              className="font-display text-xl font-semibold text-brand-amber underline-offset-4 hover:underline"
            >
              {locale === "zh-CN" ? spritz.nameZh : spritz.nameEn}
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              {locale === "zh-CN" ? spritz.descriptionZh : spritz.descriptionEn}
            </p>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              {spritz.ingredients.map((ing) => (
                <li key={ing.ingredient.id}>
                  {ing.amount ? `${ing.amount} ` : ""}
                  {locale === "zh-CN" ? ing.ingredient.nameZh : ing.ingredient.nameEn}
                  {ing.optional ? (locale === "zh-CN" ? "（可选）" : " (optional)") : ""}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mt-8 rounded-xl border border-brand-amber/30 bg-brand-amber/5 p-5">
        <h2 className="font-display text-xl font-semibold text-brand-cream">{copy.zeroProofHead}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {copy.zeroProof}{" "}
          <Link
            href={`/${locale}/non-alcoholic`}
            className="text-brand-amber underline-offset-4 hover:underline"
          >
            {locale === "zh-CN" ? "零酒精鸡尾酒 →" : "Non-alcoholic cocktails →"}
          </Link>
        </p>
      </section>

      <div className="mt-8">
        <h2 className="font-display text-2xl font-bold text-brand-cream">{copy.cousinsHead}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{copy.cousinsIntro}</p>
        <div className="mt-4">
          <CocktailGrid lang={lang} title="" items={cousinLinks} />
        </div>
      </div>

      <section className="mt-4" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold text-brand-cream">
          {copy.faqHead}
        </h2>
        <div className="space-y-3">
          {faq.map((item) => (
            <details key={item.question} className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium text-brand-cream">{item.question}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        <Link href={`/${locale}/classics`} className="text-brand-amber underline-offset-4 hover:underline">
          {locale === "zh-CN" ? "查看全部经典配方 →" : "Browse all classic recipes →"}
        </Link>
        {" · "}
        <Link href={`/${locale}/guide`} className="text-brand-amber underline-offset-4 hover:underline">
          {locale === "zh-CN" ? "居家调酒入门指南 →" : "Home bartending guide →"}
        </Link>
      </p>
    </div>
  );
}
