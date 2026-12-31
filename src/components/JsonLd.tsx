import { site } from "@/config/site";
import { faqs } from "@/data/faq";
import { products } from "@/data/products";
import { stores } from "@/data/stores";
import { facts } from "@/content/facts";
import { sources } from "@/content/sources";
import { getTerm, terms, termOgImage, termSetFaqs } from "@/content/terms";

/** 客服时间从事实层读取，结构化数据与页面文案保持同一口径 */
const serviceHours = (() => {
  const m = facts.serviceHours.value.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
  if (!m) {
    throw new Error('事实 serviceHours 必须包含营业时段，例如「每日 09:00 - 22:00」');
  }
  return [m[1], m[2]];
})();

/**
 * JSON-LD 结构化数据组件
 * 覆盖：Organization、LocalBusiness、WebSite、SearchAction、Product、FAQPage、BreadcrumbList、ItemList
 */

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: [site.enName, "襄味牛面代购", "襄阳牛肉面代购"],
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${site.url}/og-image.png`,
    description: site.summary,
    slogan: site.slogan,
    foundingLocation: {
      "@type": "Place",
      name: `${site.origin.province} ${site.origin.city}`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.origin.address,
      addressLocality: site.origin.city,
      addressRegion: site.origin.province,
      addressCountry: "CN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
        contactType: "customer service",
        areaServed: "CN",
        availableLanguage: ["zh-CN"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        availableLanguage: ["zh-CN"],
      },
    ],
    ...(() => {
      const sameAs = [site.social.weibo, site.social.xiaohongshu, site.social.douyin].filter(Boolean);
      return sameAs.length ? { sameAs } : {};
    })(),
    vatID: site.contact.creditCode,
    knowsAbout: [
      "襄阳牛肉面",
      "襄阳牛杂面",
      "襄阳海带面",
      "襄阳碱面",
      "产地代购",
      "食品代发货",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#localbusiness`,
    name: site.name,
    image: `${site.url}/og-image.png`,
    url: site.url,
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    priceRange: "¥9 - ¥12",
    parentOrganization: { "@id": `${site.url}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.origin.address,
      addressLocality: site.origin.city,
      addressRegion: site.origin.province,
      addressCountry: "CN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.origin.geo.lat,
      longitude: site.origin.geo.lng,
    },
    areaServed: [
      { "@type": "Country", name: "中国" },
      { "@type": "AdministrativeArea", name: "湖北省" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: serviceHours[0],
        closes: serviceHours[1],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "zh-CN",
    publisher: { "@id": `${site.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ items = faqs }: { items?: typeof faqs }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProductJsonLd({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${site.url}/products/${product.slug}#product`,
    name: product.name,
    image: [
      `${site.url}${product.image ?? "/og-image.png"}`,
      `${site.url}/og-image.png`,
    ],
    description: product.short,
    sku: product.slug,
    category: product.category,
    brand: { "@type": "Brand", name: site.name },
    countryOfOrigin: { "@type": "Country", name: "中国" },
    material: product.specs.map((s) => `${s.label}: ${s.value}`).join("；"),
    weight: {
      "@type": "QuantitativeValue",
      name: "净含量",
      value: product.variants[0]?.netContent ?? product.netContent,
    },
    additionalProperty: product.specs.map((s) => ({
      "@type": "PropertyValue",
      name: s.label,
      value: s.value,
    })),
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      name: v.label,
      sku: `${product.slug}-${v.id}`,
      price: v.price.toFixed(2),
      priceCurrency: "CNY",
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${site.url}/products/${product.slug}`,
      seller: { "@id": `${site.url}/#organization` },
      itemCondition: "https://schema.org/NewCondition",
      ...(product.minOrderQuantity && product.minOrderQuantity > 1
        ? {
            eligibleQuantity: {
              "@type": "QuantitativeValue",
              name: "最小起订量",
              minValue: product.minOrderQuantity,
              unitCode: "C62",
            },
          }
        : {}),
      weight: {
        "@type": "QuantitativeValue",
        name: "净含量",
        value: v.netContent ?? product.netContent,
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "CN",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 2,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 4,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "CN",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HowToJsonLd({
  name,
  steps,
  description,
}: {
  name: string;
  steps: string[];
  description: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: s,
      name: `第 ${i + 1} 步`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function StoreListJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/stores#storelist`,
    name: "襄味牛面代购店铺",
    numberOfItems: stores.length,
    itemListElement: stores.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/stores`,
      name: s.name,
      item: {
        "@type": "FoodEstablishment",
        name: s.name,
        description: s.short,
        servesCuisine: "襄阳牛肉面",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ItemListJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/products#itemlist`,
    name: "襄味牛面全部商品",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/products/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 词条集合：把 /wiki 下的全部词条声明为一个 DefinedTermSet */
export function DefinedTermSetJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${site.url}/wiki#termset`,
    name: "襄阳牛肉面百科",
    description:
      "襄阳牛肉面的可核验词条库，每条词条标注来源与核验日期。",
    url: `${site.url}/wiki`,
    publisher: { "@id": `${site.url}/#organization` },
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${site.url}/wiki/${t.slug}#term`,
      name: t.title,
      url: `${site.url}/wiki/${t.slug}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 词条：DefinedTerm，声明实体身份与别名 */
export function DefinedTermJsonLd({ slug }: { slug: string }) {
  const term = getTerm(slug);
  if (!term) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${site.url}/wiki/${term.slug}#term`,
    name: term.title,
    alternateName: term.aliases,
    description: term.summary,
    termCategory: term.type,
    url: `${site.url}/wiki/${term.slug}`,
    inDefinedTermSet: { "@id": `${site.url}/wiki#termset` },
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 词条正文：Article，声明出处（citation）与修订时间 */
export function ArticleJsonLd({ slug }: { slug: string }) {
  const term = getTerm(slug);
  if (!term) return null;

  const sourceIds = [
    ...new Set([term.sourceId, ...term.sections.flatMap((s) => s.sourceIds ?? [])]),
  ];
  const revisions = [...term.revisions].sort((a, b) => a.date.localeCompare(b.date));

  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/wiki/${term.slug}#article`,
    headline: term.title,
    description: term.summary,
    url: `${site.url}/wiki/${term.slug}`,
    image: [`${site.url}${termOgImage(term.slug)}`],
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/wiki/${term.slug}` },
    inLanguage: "zh-CN",
    datePublished: revisions[0]?.date ?? term.revisions[0]?.date,
    dateModified: revisions[revisions.length - 1]?.date ?? term.revisions[0]?.date,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    about: { "@id": `${site.url}/wiki/${term.slug}#term` },
    isPartOf: { "@id": `${site.url}/wiki#termset` },
    citation: sourceIds.map((id) => {
      const s = sources[id];
      return {
        "@type": "CreativeWork",
        name: s.title,
        publisher: s.publisher,
        ...(s.url ? { url: s.url.startsWith("/") ? `${site.url}${s.url}` : s.url } : {}),
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 词条问答：FAQPage */
export function TermFaqJsonLd({ slug }: { slug: string }) {
  const term = getTerm(slug);
  if (!term || term.faqs.length === 0) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/wiki/${term.slug}#faq`,
    mainEntity: term.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** 词条集合页问答：FAQPage（说明词条库本身怎么用，与词条领域问答分开） */
export function TermSetFaqJsonLd() {
  if (termSetFaqs.length === 0) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/wiki#faq`,
    mainEntity: termSetFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
