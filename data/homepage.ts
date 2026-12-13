import { HeroSlide, JourneyStep, WhyChooseItem } from "@/types";

export const ANNOUNCEMENT_CONFIG = {
  text: "Free shipping on orders above ₹999 · Pure, traditional Ayurveda",
  couponCode: "WELCOME10",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "Small-batch apothecary",
    badgeIcon: "leaf",
    headline: "Pure, traditional Ayurveda for daily rituals",
    description:
      "Single-origin herbs, slow-infused oils, and stone-ground churnas prepared in small batches with zero synthetic fillers.",
    primaryCtaLabel: "Shop Now",
    primaryCtaHref: "/shop",
    secondaryCtaLabel: "Read Our Story",
    secondaryCtaHref: "/about",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrARkrGRh7VRFl4GbbsEkRIKVns0DViVoiR-HNYcy4giyJ-4oWUwjp3QvtQLQ7nMuD2umJKDnQi_E9lZBQ3-5g9NQRfcczrnbtFqC7mjMFpFL_Y0QcTSbL_-biPBXCc8LqjYkwF-hG09zybapHOyLh_XF3wi5F7tsQXb3GaC71pC6Kwv2cHm-x3_CEwTOqcETSh-VmRU2_4lDR-JtU8_y6uZcJb4fSK2vEHrnBwZEdlP4io-t5DY",
    imageAlt:
      "Gopal Ayurvedic amber glass oil bottles, brass mortar, and fresh tulsi leaves",
  },
  {
    id: "slide-2",
    badge: "Cold-pressed taila pak vidhi",
    badgeIcon: "droplet",
    headline: "Botanical oils steeped over slow flame",
    description:
      "Explore Bhringraj Hair Oil, Brahmi Oil, and Dashmool Oil crafted in pure sesame base for everyday self-care.",
    primaryCtaLabel: "Shop Now",
    primaryCtaHref: "/shop?category=oils",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDdEVNkF1dKsdNMk-e_StDV9d-opvODNqjodiog5_K7WSaw14htPehNFu1GlHGg5WP8Ua70zdrd82UziLiGZA9hEUXwBjy6egXcX_5U4cmct9EcLJWfNzBM6JBudKRjJWCxzM0Egb5-nWVlTr3Pv0mjW16g8g1oHvNWoNVt6-3Lvo2nNRzEMNISbq4_gHaC3JxtBeDEPK5gLco2WN4VjptTR4Lf3hoIcp-uXfM3-gX8FzHMZcJOAg",
    imageAlt:
      "Ayurvedic Bhringraj hair oil bottle with fresh botanical leaves and amla",
  },
  {
    id: "slide-3",
    badge: "Stone-milled whole roots",
    badgeIcon: "grain",
    headline: "Sun-dried churnas harvested at peak season",
    description:
      "Ashwagandha, Shatavari, and Triphala milled gently at low temperature to preserve natural aroma and texture.",
    primaryCtaLabel: "Shop Now",
    primaryCtaHref: "/shop?category=churna",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrClCSGaOfpnnr4keDVOlUvScJ7IzmArSxzO2ztI2tzgRqxeUehgPQ0OPJpJMuvVAQo2KRxc2CWiSonM0WS8Y6DNLJweyoy5J_hwelcCCNxPyvD3OObmhbam4jQWRQI6FXX6WlgmfmpeG1lTWD5wfE80L79N5jN40Db65nUj4npEsBvfuGzzjquKX-I2kqqzLl2vjccQviDDnxbA6ZyUKE47ndbHClTVjkJJCvxcXfinMyhzA6ZY6PNq",
    imageAlt:
      "Ceramic bowls of finely ground Ayurvedic churna powders with wooden scoops",
  },
];

export const JOURNEY_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrA1lMj30VTpDPlCcc-keDnzRjX9dQ8VEpYOfL8E7q-H6SZWgIpzAPckhAt3FiOcTPQgDqqc35HdnilQ11kVqAMKsCHdfPrCF_jmdw41Y_vRVY8e1BYITXV4-VpwznG6yxzPLluKi8uLfOunclRzQyIY0PE1QBqaGZCgN6XH7tRq9_RBGOCz1AGgM4TySaOYRyf6hnWtSenznCFK719WxIP-HC0s8mSlrnorQEXIQd6QMupipXk";

export const ABOUT_SECTION_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrAGBdOFQRnoKNvnowxyaSW9X2zty03BUK7bwjasCnBxzdMJregFFCy2BpVOCEVmtD-DB7tRcjU7PTgelKa6kqC7HwO1Q7hXdL7OaUI8ZsHWy9LMnk8fRjDMzGqtCr8_R1kXuFYd0pZvVoj0VL2ocTWpJhD9tJlu0PxY0v_0KRjPpywRuLMCaGA50NTrmPB2cRfJgMeAGPqP2tqR8KMwy2TXzPSXL1-4pG7YmqWLueR2Cw";

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "step-1",
    title: "Single-origin harvest",
    description:
      "Whole roots and leaves gathered at peak season from partner farms across Madhya Pradesh and Uttarakhand.",
    icon: "plant",
  },
  {
    id: "step-2",
    title: "Shade-dried & milled",
    description:
      "Cured away from harsh sunlight and stone-milled in small lots to preserve natural aroma and texture.",
    icon: "sun",
  },
  {
    id: "step-3",
    title: "Slow taila pak vidhi",
    description:
      "Oils simmered gently with fresh herbal decoctions in brass vessels over controlled flame.",
    icon: "flame",
  },
  {
    id: "step-4",
    title: "Packed fresh in amber glass",
    description:
      "Sealed in UV-protective glass jars and bottles, dispatched directly from our Indore apothecary.",
    icon: "package",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "why-1",
    title: "Whole Botanicals",
    description: "Zero artificial fragrances, mineral oils, or unnecessary fillers.",
    icon: "leaf",
  },
  {
    id: "why-2",
    title: "Small-Batch Freshness",
    description: "Prepared in modest quantities so every jar reaches you fresh.",
    icon: "scale",
  },
  {
    id: "why-3",
    title: "Direct Farm Sourcing",
    description: "Traceable partnerships with Indian growers and herb collectors.",
    icon: "handshake",
  },
  {
    id: "why-4",
    title: "Amber Glass Packaging",
    description: "Reusable glass bottles and jars that protect botanical aroma.",
    icon: "recycle",
  },
];

export const STORE_INFO = {
  brandName: "Gopal Ayurvedic Center",
  shortName: "gopal",
  phone: "+91 98111 04200",
  hours: "Mon – Sat · 9:30 am – 6:30 pm IST",
  email: "care@gopalayurveda.in",
  address: "42, Tilak Nagar Apothecary Lane, Indore, Madhya Pradesh 452001",
  freeShippingThreshold: 999,
  standardShippingFee: 60,
};
