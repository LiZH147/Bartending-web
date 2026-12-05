import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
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
    title: "Non-Alcoholic Cocktails: 10 Zero-Proof Classics",
    description:
      "Zero-proof versions of 10 classic cocktails — Mojito, Margarita, Daiquiri and more. Every alcoholic ingredient swaps 1:1 for a non-alcoholic spirit at the same amount, plus a make-ahead pitcher for a crowd.",
    h1: "Non-alcoholic cocktails",
    intro:
      "Zero-proof does not mean a different drink. Each cocktail below is a classic from NIGHTCAP with its alcoholic ingredients swapped 1:1 — same millilitres, same method, same glass — for a non-alcoholic spirit. A Mojito is still 45 ml of white rum's place filled by 45 ml of non-alcoholic rum; the mint, lime and syrup do not change. If a classic is not listed here, it usually means its flavour depends too much on the alcohol itself: stirred, spirit-forward drinks like the Negroni and the Old Fashioned lose the most.",
    groupsHead: "Zero-proof by occasion",
    pitcherHead: "Make a pitcher for 8",
    pitcherIntro:
      "The rule for batching is simple: multiply every amount by 8, mix everything except the fizz in a jug, and add soda and ice per glass. Worked example — Mojito for 8:",
    pitcherNote:
      "Soda, tonic and ginger beer always go in per glass, never in the jug — they go flat.",
    unchangedNote:
      "Everything else stays as the original recipe — see the recipe page for the full list.",
    faqHead: "Frequently asked questions",
  },
  "zh-CN": {
    title: "零酒精鸡尾酒：10 款经典无酒精版",
    description:
      "10 款经典鸡尾酒的零酒精版——莫吉托、玛格丽特、得其利等。每个含酒精配料都按 1:1 等量替换为无酒精烈酒，另附 8 人份预调壶做法。",
    h1: "零酒精鸡尾酒",
    intro:
      "零酒精不等于另一杯酒。下面每一款都是本站的经典配方，只是把含酒精的配料按 1:1 等量换成了无酒精烈酒——毫升数、做法、杯型都不变。莫吉托依然是 45 毫升白朗姆的位置换成 45 毫升无酒精白朗姆，薄荷、青柠和糖浆纹丝不动。如果某款经典不在这里，通常是因为它的风味太依赖酒精本身：像内格罗尼、老式这类以烈酒为主的搅拌型鸡尾酒，去了酒精损失最大。",
    groupsHead: "按场合选零酒精",
    pitcherHead: "8 人份预调壶",
    pitcherIntro:
      "批量做的规则很简单：所有用量 ×8，苏打之外的东西在壶里搅匀，苏打和冰按杯加。示例——8 人份莫吉托：",
    pitcherNote: "苏打、汤力水和姜汁啤酒永远按杯加，不要加进壶里，否则会跑气。",
    unchangedNote: "其余配料与原配方一致，完整配方见配方页。",
    faqHead: "常见问题",
  },
} as const;

interface NaSwap {
  ingredientId: string;
  naEn: string;
  naZh: string;
}

interface OccasionGroup {
  id: string;
  headingEn: string;
  headingZh: string;
  blurbEn: string;
  blurbZh: string;
  drinks: { id: string; swaps: NaSwap[] }[];
}

/**
 * Zero-proof sets, grouped by occasion. The swap is always 1:1 by amount:
 * the millilitres come from the recipe itself at render time, so the numbers
 * on this page can never drift from the recipe pages.
 */
const GROUPS: OccasionGroup[] = [
  {
    id: "brunch",
    headingEn: "Brunch",
    headingZh: "早午餐",
    blurbEn:
      "Slow mornings, sparkling wine, orange juice. These two are the easiest zero-proof swaps on the page — the flavour is mostly juice and fizz.",
    blurbZh:
      "慢悠悠的早晨、气泡酒与橙汁。这两款是本页最容易做的零酒精版——风味主要来自果汁和气泡。",
    drinks: [
      {
        id: "mimosa",
        swaps: [{ ingredientId: "champagne", naEn: "non-alcoholic sparkling wine", naZh: "无酒精起泡酒" }],
      },
      {
        id: "aperol_spritz",
        swaps: [
          { ingredientId: "aperol", naEn: "non-alcoholic aperitif", naZh: "无酒精开胃酒" },
          { ingredientId: "prosecco", naEn: "non-alcoholic sparkling wine", naZh: "无酒精起泡酒" },
        ],
      },
    ],
  },
  {
    id: "summer",
    headingEn: "Summer & poolside",
    headingZh: "夏日与泳池边",
    blurbEn:
      "Mint, grapefruit, cola and lime do the heavy lifting here — the rum and tequila are passengers, so the swap is painless.",
    blurbZh: "薄荷、西柚、可乐与青柠是这里的主角，朗姆与龙舌兰只是配角，所以替换起来毫无压力。",
    drinks: [
      {
        id: "mojito",
        swaps: [{ ingredientId: "white_rum", naEn: "non-alcoholic white rum", naZh: "无酒精白朗姆" }],
      },
      {
        id: "paloma",
        swaps: [{ ingredientId: "tequila", naEn: "non-alcoholic tequila", naZh: "无酒精龙舌兰" }],
      },
      {
        id: "cuba_libre",
        swaps: [{ ingredientId: "white_rum", naEn: "non-alcoholic white rum", naZh: "无酒精白朗姆" }],
      },
      {
        id: "daiquiri",
        swaps: [{ ingredientId: "white_rum", naEn: "non-alcoholic white rum", naZh: "无酒精白朗姆" }],
      },
    ],
  },
  {
    id: "sours-highballs",
    headingEn: "Classic sours & highballs",
    headingZh: "经典酸酒与高球",
    blurbEn:
      "Citrus and fizz carry these drinks. Swap the base spirit 1:1 and everything else — juice, syrup, soda — stays exactly as the recipe says.",
    blurbZh: "柑橘与气泡撑起了这些酒。基酒按 1:1 替换，其余果汁、糖浆、苏打都与原配方完全一致。",
    drinks: [
      {
        id: "margarita",
        swaps: [
          { ingredientId: "tequila", naEn: "non-alcoholic tequila", naZh: "无酒精龙舌兰" },
          { ingredientId: "triple_sec", naEn: "non-alcoholic triple sec", naZh: "无酒精橙味利口酒" },
        ],
      },
      {
        id: "tom_collins",
        swaps: [{ ingredientId: "gin", naEn: "non-alcoholic gin", naZh: "无酒精金酒" }],
      },
      {
        id: "gin_and_tonic",
        swaps: [{ ingredientId: "gin", naEn: "non-alcoholic gin", naZh: "无酒精金酒" }],
      },
      {
        id: "moscow_mule",
        swaps: [{ ingredientId: "vodka", naEn: "non-alcoholic vodka", naZh: "无酒精伏特加" }],
      },
    ],
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "zh-CN" ? "zh-CN" : "en";
  const copy = COPY[locale];
  const canonical = abs(`/${locale}/non-alcoholic`);
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        en: abs("/en/non-alcoholic"),
        "zh-CN": abs("/zh-CN/non-alcoholic"),
        "x-default": abs("/en/non-alcoholic"),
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

/** Scale one ingredient amount ("45 ml", "8 leaves") by a factor. */
function scaledAmount(amount: string, times: number): string {
  const n = parseInt(amount, 10);
  if (Number.isNaN(n)) return amount;
  const unit = amount.replace(/^[0-9.]+/, "").trim();
  return `${n * times}${unit ? ` ${unit}` : ""}`;
}

export default async function NonAlcoholicPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === "zh-CN" ? "zh-CN" : "en";
  const copy = COPY[locale];

  const cocktails = (await listCocktails()).filter((c) => c.source === "classic");
  const byId = new Map(cocktails.map((c) => [c.id, c]));

  const allDrinks = GROUPS.flatMap((g) => g.drinks);
  const allLinks = allDrinks
    .map((d) => byId.get(d.id))
    .filter((c): c is HydratedCocktail => Boolean(c))
    .map((c) => ({
      name: locale === "zh-CN" ? c.nameZh : c.nameEn,
      url: `/${locale}/cocktail/${c.id}`,
    }));

  const mojito = byId.get("mojito");

  const faq =
    locale === "zh-CN"
      ? [
          {
            question: "零酒精鸡尾酒味道一样吗？",
            answer:
              "接近，但不完全一样。柑橘、薄荷、姜和水果撑起了大部分风味，所以酸酒和高球最容易还原；缺的是酒精带来的暖意和刺激——这也是搅拌型烈酒主导的鸡尾酒不在本页的原因。",
          },
          {
            question: "需要买哪些无酒精烈酒？",
            answer:
              "每种想替换的基酒买一瓶：无酒精金酒、白朗姆、龙舌兰、伏特加、开胃酒和起泡酒，就能覆盖本页全部 10 款。果汁、糖浆、苏打、汤力水和姜汁啤酒和原配方完全一样。",
          },
          {
            question: "所有经典鸡尾酒都能做零酒精版吗？",
            answer:
              "不能。风味主要来自烈酒本身的酒——内格罗尼、老式、马提尼——去了酒精损失太大。本页的 10 款能成立，是因为它们的风味来自柑橘、香草、姜、可乐或果汁。",
          },
          {
            question: "聚会怎么批量做零酒精鸡尾酒？",
            answer:
              "所有用量 ×8，苏打之外的东西在壶里搅匀，苏打、汤力水或姜汁啤酒和冰按杯加，这样才一直有气泡。上面的莫吉托预调壶就是完整示例。",
          },
        ]
      : [
          {
            question: "Do zero-proof cocktails taste the same?",
            answer:
              "Close, not identical. The citrus, mint, ginger and fruit carry most of the flavour, so sours and highballs translate best. What is missing is the warmth and bite of alcohol — which is why stirred, spirit-forward drinks like the Negroni and the Old Fashioned are not on this page.",
          },
          {
            question: "What non-alcoholic spirits do I need?",
            answer:
              "One bottle per base spirit you want to replace: a non-alcoholic gin, white rum, tequila, vodka, aperitif and sparkling wine cover all 10 drinks on this page. Juices, syrups, soda, tonic and ginger beer are exactly the same as in the original recipes.",
          },
          {
            question: "Can every classic cocktail go zero-proof?",
            answer:
              "No. Drinks whose flavour is mostly the spirit itself — Negroni, Old Fashioned, Martini — lose too much without alcohol. The 10 here work because their flavour comes from citrus, herbs, ginger, cola or juice.",
          },
          {
            question: "How do I batch zero-proof cocktails for a party?",
            answer:
              "Multiply every amount by 8 and mix everything but the fizz in a jug; add soda, tonic or ginger beer and ice per glass so it stays fizzy. The Mojito pitcher above is the worked example.",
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
              { name: copy.h1, url: `/${locale}/non-alcoholic` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(itemListJsonLd(allLinks)),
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

      <h2 className="mt-10 font-display text-2xl font-bold text-brand-cream">{copy.groupsHead}</h2>

      {GROUPS.map((group) => (
        <section key={group.id} className="mt-6">
          <h3 className="font-display text-xl font-semibold text-brand-cream">
            {locale === "zh-CN" ? group.headingZh : group.headingEn}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {locale === "zh-CN" ? group.blurbZh : group.blurbEn}
          </p>
          <div className="mt-4 space-y-3">
            {group.drinks.map((drink) => {
              const cocktail = byId.get(drink.id);
              if (!cocktail) return null;
              return (
                <div key={drink.id} className="rounded-xl border border-border bg-card p-4">
                  <Link
                    href={`/${locale}/cocktail/${cocktail.id}`}
                    className="font-display text-lg font-semibold text-brand-amber underline-offset-4 hover:underline"
                  >
                    {locale === "zh-CN" ? cocktail.nameZh : cocktail.nameEn}
                  </Link>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {drink.swaps.map((swap) => {
                      const ing = cocktail.ingredients.find(
                        (i) => i.ingredient.id === swap.ingredientId,
                      );
                      if (!ing) return null;
                      const origName =
                        locale === "zh-CN" ? ing.ingredient.nameZh : ing.ingredient.nameEn;
                      const naName = locale === "zh-CN" ? swap.naZh : swap.naEn;
                      return (
                        <li key={swap.ingredientId}>
                          {locale === "zh-CN"
                            ? `${ing.amount} ${naName}，替代 ${origName}`
                            : `${ing.amount} ${naName} in place of ${origName}`}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-2 text-sm text-muted-foreground">{copy.unchangedNote}</p>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {mojito && (
        <section className="mt-10 rounded-xl border border-brand-amber/30 bg-brand-amber/5 p-5">
          <h2 className="font-display text-xl font-semibold text-brand-cream">{copy.pitcherHead}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{copy.pitcherIntro}</p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {mojito.ingredients.map((ing) => {
              const isSwapped = ing.ingredient.id === "white_rum";
              const name = isSwapped
                ? locale === "zh-CN"
                  ? "无酒精白朗姆"
                  : "non-alcoholic white rum"
                : locale === "zh-CN"
                  ? ing.ingredient.nameZh
                  : ing.ingredient.nameEn;
              // Soda goes in per glass, never in the jug.
              if (ing.ingredient.id === "club_soda") return null;
              return (
                <li key={ing.ingredient.id}>
                  {scaledAmount(ing.amount, 8)} {name}
                </li>
              );
            })}
            <li>
              {locale === "zh-CN"
                ? "苏打水：每杯现加补满"
                : "Club soda: top up per glass"}
            </li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            <Link
              href={`/${locale}/cocktail/mojito`}
              className="text-brand-amber underline-offset-4 hover:underline"
            >
              {locale === "zh-CN" ? "莫吉托单杯配方 →" : "Single Mojito recipe →"}
            </Link>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{copy.pitcherNote}</p>
        </section>
      )}

      <section className="mt-10" aria-labelledby="faq-heading">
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
        <Link href={`/${locale}/spritz`} className="text-brand-amber underline-offset-4 hover:underline">
          {locale === "zh-CN" ? "斯普利茨鸡尾酒 →" : "Spritz cocktails →"}
        </Link>
        {" · "}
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
