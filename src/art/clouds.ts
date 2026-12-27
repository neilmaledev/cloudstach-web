import type { StaticImageData } from "next/image";
import homeHeroLightWide from "./clouds/home-hero-light-wide.webp";
import homeHeroLightTall from "./clouds/home-hero-light-tall.webp";
import homeHeroDarkWide from "./clouds/home-hero-dark-wide.webp";
import homeHeroDarkTall from "./clouds/home-hero-dark-tall.webp";
import homeMakeLightWide from "./clouds/home-make-light-wide.webp";
import homeMakeLightTall from "./clouds/home-make-light-tall.webp";
import homeMakeDarkWide from "./clouds/home-make-dark-wide.webp";
import homeMakeDarkTall from "./clouds/home-make-dark-tall.webp";
import homeHowLightWide from "./clouds/home-how-light-wide.webp";
import homeHowLightTall from "./clouds/home-how-light-tall.webp";
import homeHowDarkWide from "./clouds/home-how-dark-wide.webp";
import homeHowDarkTall from "./clouds/home-how-dark-tall.webp";
import homeProductLightWide from "./clouds/home-product-light-wide.webp";
import homeProductLightTall from "./clouds/home-product-light-tall.webp";
import homeProductDarkWide from "./clouds/home-product-dark-wide.webp";
import homeProductDarkTall from "./clouds/home-product-dark-tall.webp";
import homeValuesLightWide from "./clouds/home-values-light-wide.webp";
import homeValuesLightTall from "./clouds/home-values-light-tall.webp";
import homeValuesDarkWide from "./clouds/home-values-dark-wide.webp";
import homeValuesDarkTall from "./clouds/home-values-dark-tall.webp";
import homeContactLightWide from "./clouds/home-contact-light-wide.webp";
import homeContactLightTall from "./clouds/home-contact-light-tall.webp";
import aboutHeroLightWide from "./clouds/about-hero-light-wide.webp";
import aboutHeroLightTall from "./clouds/about-hero-light-tall.webp";
import aboutHeroDarkWide from "./clouds/about-hero-dark-wide.webp";
import aboutHeroDarkTall from "./clouds/about-hero-dark-tall.webp";
import aboutPurposeLightWide from "./clouds/about-purpose-light-wide.webp";
import aboutPurposeLightTall from "./clouds/about-purpose-light-tall.webp";
import aboutPurposeDarkWide from "./clouds/about-purpose-dark-wide.webp";
import aboutPurposeDarkTall from "./clouds/about-purpose-dark-tall.webp";
import aboutValuesLightWide from "./clouds/about-values-light-wide.webp";
import aboutValuesLightTall from "./clouds/about-values-light-tall.webp";
import aboutValuesDarkWide from "./clouds/about-values-dark-wide.webp";
import aboutValuesDarkTall from "./clouds/about-values-dark-tall.webp";
import aboutJoinLightWide from "./clouds/about-join-light-wide.webp";
import aboutJoinLightTall from "./clouds/about-join-light-tall.webp";
import aboutJoinDarkWide from "./clouds/about-join-dark-wide.webp";
import aboutJoinDarkTall from "./clouds/about-join-dark-tall.webp";
import productsHeroLightWide from "./clouds/products-hero-light-wide.webp";
import productsHeroLightTall from "./clouds/products-hero-light-tall.webp";
import productsHeroDarkWide from "./clouds/products-hero-dark-wide.webp";
import productsHeroDarkTall from "./clouds/products-hero-dark-tall.webp";
import productsListLightWide from "./clouds/products-list-light-wide.webp";
import productsListLightTall from "./clouds/products-list-light-tall.webp";
import productsListDarkWide from "./clouds/products-list-dark-wide.webp";
import productsListDarkTall from "./clouds/products-list-dark-tall.webp";
import productsAimsLightWide from "./clouds/products-aims-light-wide.webp";
import productsAimsLightTall from "./clouds/products-aims-light-tall.webp";
import productsAimsDarkWide from "./clouds/products-aims-dark-wide.webp";
import productsAimsDarkTall from "./clouds/products-aims-dark-tall.webp";
import productsJoinLightWide from "./clouds/products-join-light-wide.webp";
import productsJoinLightTall from "./clouds/products-join-light-tall.webp";
import productsJoinDarkWide from "./clouds/products-join-dark-wide.webp";
import productsJoinDarkTall from "./clouds/products-join-dark-tall.webp";
import contactLightWide from "./clouds/contact-light-wide.webp";
import contactLightTall from "./clouds/contact-light-tall.webp";
import legalLightWide from "./clouds/legal-light-wide.webp";
import legalLightTall from "./clouds/legal-light-tall.webp";
import legalDarkWide from "./clouds/legal-dark-wide.webp";
import legalDarkTall from "./clouds/legal-dark-tall.webp";
import missingLightWide from "./clouds/missing-light-wide.webp";
import missingLightTall from "./clouds/missing-light-tall.webp";

export type CloudLayer = Record<
  "wide" | "tall",
  { image: StaticImageData; box: [x: number, y: number, width: number, height: number] }
>;

/**
 * Clouds for each section, light and dark. Without a dark version, both themes
 * use the light one. A box is measured from the middle of the section, on a
 * 1440px wide page for "wide" and a 390px one for "tall".
 */
export const clouds = {
  "home-hero": {
    light: {
      wide: { image: homeHeroLightWide, box: [-720, -33, 1440, 616] },
      tall: { image: homeHeroLightTall, box: [-195, 90.5, 390, 346] },
    },
    dark: {
      wide: { image: homeHeroDarkWide, box: [-720, -33, 1440, 616] },
      tall: { image: homeHeroDarkTall, box: [-195, 90.5, 390, 346] },
    },
  },
  "home-make": {
    light: {
      wide: { image: homeMakeLightWide, box: [349, -389.7, 371, 357] },
      tall: { image: homeMakeLightTall, box: [137, -262.3, 58, 167] },
    },
    dark: {
      wide: { image: homeMakeDarkWide, box: [349, -389.7, 371, 357] },
      tall: { image: homeMakeDarkTall, box: [137, -262.3, 58, 167] },
    },
  },
  "home-how": {
    light: {
      wide: { image: homeHowLightWide, box: [-720, -224.5, 1440, 603] },
      tall: { image: homeHowLightTall, box: [-195, -285.9, 390, 518.5] },
    },
    dark: {
      wide: { image: homeHowDarkWide, box: [-720, -224.5, 1440, 603] },
      tall: { image: homeHowDarkTall, box: [-195, -285.9, 390, 518.5] },
    },
  },
  "home-product": {
    light: {
      wide: { image: homeProductLightWide, box: [-720, -421, 1440, 828] },
      tall: { image: homeProductLightTall, box: [-195, -263.7, 390, 589.5] },
    },
    dark: {
      wide: { image: homeProductDarkWide, box: [-720, -421, 1440, 828] },
      tall: { image: homeProductDarkTall, box: [-195, -263.7, 390, 589.5] },
    },
  },
  "home-values": {
    light: {
      wide: { image: homeValuesLightWide, box: [459, -482.7, 261, 231] },
      tall: { image: homeValuesLightTall, box: [86, -367.4, 109, 121] },
    },
    dark: {
      wide: { image: homeValuesDarkWide, box: [459, -482.7, 261, 231] },
      tall: { image: homeValuesDarkTall, box: [86, -367.4, 109, 121] },
    },
  },
  "home-contact": {
    light: {
      wide: { image: homeContactLightWide, box: [-720, 109.2, 1440, 464] },
      tall: { image: homeContactLightTall, box: [-195, 309.2, 390, 304.5] },
    },
  },
  "about-hero": {
    light: {
      wide: { image: aboutHeroLightWide, box: [-606, 94, 1326, 408] },
      tall: { image: aboutHeroLightTall, box: [-195, 190, 390, 291.5] },
    },
    dark: {
      wide: { image: aboutHeroDarkWide, box: [-606, 94, 1326, 408] },
      tall: { image: aboutHeroDarkTall, box: [-195, 190, 390, 291.5] },
    },
  },
  "about-purpose": {
    light: {
      wide: { image: aboutPurposeLightWide, box: [-720, -346.5, 1440, 746] },
      tall: { image: aboutPurposeLightTall, box: [-195, -156, 390, 406] },
    },
    dark: {
      wide: { image: aboutPurposeDarkWide, box: [-720, -346.5, 1440, 746] },
      tall: { image: aboutPurposeDarkTall, box: [-195, -156, 390, 406] },
    },
  },
  "about-values": {
    light: {
      wide: { image: aboutValuesLightWide, box: [-720, -133.2, 1440, 413] },
      tall: { image: aboutValuesLightTall, box: [-195, -73.5, 390, 456.5] },
    },
    dark: {
      wide: { image: aboutValuesDarkWide, box: [-720, -133.2, 1440, 413] },
      tall: { image: aboutValuesDarkTall, box: [-195, -73.5, 390, 456.5] },
    },
  },
  "about-join": {
    light: {
      wide: { image: aboutJoinLightWide, box: [-720, -114.4, 1440, 335] },
      tall: { image: aboutJoinLightTall, box: [-195, -79.1, 390, 206] },
    },
    dark: {
      wide: { image: aboutJoinDarkWide, box: [-720, -114.4, 1440, 335] },
      tall: { image: aboutJoinDarkTall, box: [-195, -79.1, 390, 206] },
    },
  },
  "products-hero": {
    light: {
      wide: { image: productsHeroLightWide, box: [-699, 125, 1419, 368] },
      tall: { image: productsHeroLightTall, box: [-195, 228, 390, 248.5] },
    },
    dark: {
      wide: { image: productsHeroDarkWide, box: [-699, 125, 1419, 368] },
      tall: { image: productsHeroDarkTall, box: [-195, 228, 390, 248.5] },
    },
  },
  "products-list": {
    light: {
      wide: { image: productsListLightWide, box: [-720, -391.3, 1440, 632] },
      tall: { image: productsListLightTall, box: [-195, -209.8, 390, 348] },
    },
    dark: {
      wide: { image: productsListDarkWide, box: [-720, -391.3, 1440, 632] },
      tall: { image: productsListDarkTall, box: [-195, -209.8, 390, 348] },
    },
  },
  "products-aims": {
    light: {
      wide: { image: productsAimsLightWide, box: [-720, -294.8, 1440, 546] },
      tall: { image: productsAimsLightTall, box: [-195, -228.1, 390, 410] },
    },
    dark: {
      wide: { image: productsAimsDarkWide, box: [-720, -294.8, 1440, 546] },
      tall: { image: productsAimsDarkTall, box: [-195, -228.1, 390, 410] },
    },
  },
  "products-join": {
    light: {
      wide: { image: productsJoinLightWide, box: [-720, -201.8, 1440, 415] },
      tall: { image: productsJoinLightTall, box: [-195, -46.2, 390, 166] },
    },
    dark: {
      wide: { image: productsJoinDarkWide, box: [-720, -201.8, 1440, 415] },
      tall: { image: productsJoinDarkTall, box: [-195, -46.2, 390, 166] },
    },
  },
  contact: {
    // The homepage's sunrise clouds. The contact pictures are drawn for a night sky.
    light: {
      wide: { image: homeHeroLightWide, box: [-720, -74, 1440, 616] },
      tall: { image: homeHeroLightTall, box: [-195, 108.5, 390, 346] },
    },
    dark: {
      wide: { image: contactLightWide, box: [-720, -74, 1440, 551] },
      tall: { image: contactLightTall, box: [-195, 108.5, 390, 434] },
    },
  },
  legal: {
    light: {
      wide: { image: legalLightWide, box: [-720, -1021, 1440, 1912] },
      tall: { image: legalLightTall, box: [-195, -1105.3, 390, 2096.5] },
    },
    dark: {
      wide: { image: legalDarkWide, box: [-720, -1021, 1440, 1912] },
      tall: { image: legalDarkTall, box: [-195, -1105.3, 390, 2096.5] },
    },
  },
  missing: {
    // The About page's daytime clouds. The missing pictures are drawn for a night sky.
    light: {
      wide: { image: aboutValuesLightWide, box: [-720, -117, 1440, 413] },
      tall: { image: aboutValuesLightTall, box: [-195, -220, 390, 456.5] },
    },
    dark: {
      wide: { image: missingLightWide, box: [-720, -261, 1440, 557] },
      tall: { image: missingLightTall, box: [-195, -168.5, 390, 405] },
    },
  },
} satisfies Record<string, { light: CloudLayer; dark?: CloudLayer }> as Record<
  CloudName,
  { light: CloudLayer; dark?: CloudLayer }
>;

export type CloudName =
  | "home-hero"
  | "home-make"
  | "home-how"
  | "home-product"
  | "home-values"
  | "home-contact"
  | "about-hero"
  | "about-purpose"
  | "about-values"
  | "about-join"
  | "products-hero"
  | "products-list"
  | "products-aims"
  | "products-join"
  | "contact"
  | "legal"
  | "missing";
