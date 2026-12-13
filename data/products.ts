import { Coupon, Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-bhringraj-hair-oil",
    slug: "bhringraj-hair-oil",
    name: "Bhringraj Hair Oil",
    category: "Oils",
    categorySlug: "oils",
    shortDescription: "Cold-pressed sesame & amla botanical hair oil",
    description:
      "Prepared using classical taila pak vidhi, fresh Bhringraj leaves and wild Amla are gently simmered in cold-pressed black sesame oil for 48 hours. Free from mineral oil, silicones, and synthetic fragrance.",
    price: 340,
    defaultPackSize: "100ml",
    variants: [
      { label: "100ml", price: 340 },
      { label: "200ml", price: 620 },
    ],
    rating: 4.9,
    featured: true,
    bestSeller: true,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrBctXK10uAaiqle5kEG40_EnHx0VHUx_5nKPUw-Di74ojRmbKCEnvc_9O1YuxzSNY25qRkab7RkqUc3ZEQwxz1_KFr8qFrBAwysNIGZfg8KgkwEJIxDvE8lGelv9rjlvSQME3CEZh5oJr1xkobAxmLXfRPSkPQbLzCSLivNZAy1UvS6l_dxAbeyVDKBa_E12UqoEr-am4su7QH3J-uSKhs6QJUclbkk9qK5BjWJKjIixsAbwehFUjuWLQ",
      "https://lh3.googleusercontent.com/aida/ALJJyrDdEVNkF1dKsdNMk-e_StDV9d-opvODNqjodiog5_K7WSaw14htPehNFu1GlHGg5WP8Ua70zdrd82UziLiGZA9hEUXwBjy6egXcX_5U4cmct9EcLJWfNzBM6JBudKRjJWCxzM0Egb5-nWVlTr3Pv0mjW16g8g1oHvNWoNVt6-3Lvo2nNRzEMNISbq4_gHaC3JxtBeDEPK5gLco2WN4VjptTR4Lf3hoIcp-uXfM3-gX8FzHMZcJOAg",
      "https://lh3.googleusercontent.com/aida/ALJJyrA1lMj30VTpDPlCcc-keDnzRjX9dQ8VEpYOfL8E7q-H6SZWgIpzAPckhAt3FiOcTPQgDqqc35HdnilQ11kVqAMKsCHdfPrCF_jmdw41Y_vRVY8e1BYITXV4-VpwznG6yxzPLluKi8uLfOunclRzQyIY0PE1QBqaGZCgN6XH7tRq9_RBGOCz1AGgM4TySaOYRyf6hnWtSenznCFK719WxIP-HC0s8mSlrnorQEXIQd6QMupipXk",
    ],
    ingredients:
      "Cold-pressed Til (Sesame) Oil, Bhringraj (Eclipta alba), Amla, Brahmi, and Yashtimadhu.",
    suggestedRitual:
      "Warm a small amount between your palms and massage gently into the scalp before rest or 1 hour prior to washing.",
  },
  {
    id: "prod-ashwagandha-churna",
    slug: "ashwagandha-churna",
    name: "Ashwagandha Churna",
    category: "Churna",
    categorySlug: "churna",
    shortDescription: "Finely milled Nagori root powder in glass jar",
    description:
      "Single-origin Nagori Ashwagandha roots harvested at maturity, shade-dried, and stone-milled at low heat to preserve natural aroma and texture. Packed fresh in UV-protective amber glass.",
    price: 260,
    defaultPackSize: "50g",
    variants: [
      { label: "50g", price: 260 },
      { label: "100g", price: 480 },
      { label: "200g", price: 890 },
    ],
    rating: 4.8,
    featured: true,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrD9TLDD_QbNovyD556BzQ6JRQd1ljepfg8HJnjxxQZxG_m_iHzF3YWWjnt_Ti5R7ZnNkJkMSRCL-2Svg7XkQ3DmmwttktPfcfMlsX8zwCyXia4N9nS8FVrC7Q3CTnvmYxDfsBpLIGsVDUCSP_KaKs4Xlmf0jbbvdmBR1mapkJorUJv5pmmJk8ir-J2otAk3Tgkh9eMSw035KnCNt0YIozJroVuVpT4plA_XgC2JrqgdjGU-ifFga2kAoTgakk5_",
      "https://lh3.googleusercontent.com/aida/ALJJyrClCSGaOfpnnr4keDVOlUvScJ7IzmArSxzO2ztI2tzgRqxeUehgPQ0OPJpJMuvVAQo2KRxc2CWiSonM0WS8Y6DNLJweyoy5J_hwelcCCNxPyvD3OObmhbam4jQWRQI6FXX6WlgmfmpeG1lTWD5wfE80L79N5jN40Db65nUj4npEsBvfuGzzjquKX-I2kqqzLl2vjccQviDDnxbA6ZyUKE47ndbHClTVjkJJCvxcXfinMyhzA6ZY6PNq",
    ],
    ingredients: "100% pure Nagori Ashwagandha (Withania somnifera) root powder.",
  },
  {
    id: "prod-triphala-churna",
    slug: "triphala-churna",
    name: "Triphala Churna",
    category: "Churna",
    categorySlug: "churna",
    shortDescription: "Classical blend of Amla, Haritaki & Bibhitaki",
    description:
      "Prepared in the traditional classical proportion using shade-dried fruits of Amla, Haritaki, and Bibhitaki, stone-ground in small batches without preservatives or fillers.",
    price: 180,
    defaultPackSize: "50g",
    variants: [
      { label: "50g", price: 180 },
      { label: "100g", price: 330 },
      { label: "200g", price: 610 },
    ],
    rating: 4.9,
    featured: true,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrAH5Nd6h-cEPEpJQaPCgJBDBeowpwlouerY-BG2f8Z7J_Wa0Ye37Fbjpc7VYJrvkGhdB_9DXRJn1KU8klF4gm82iNqCo12kOrMy56cONHBW2tqSOF6mEqpsRAco6bzklqr_YkuWA6ZUK-NETOkiK6KdNndGm8fpOtWmkAaYqrEHmVfqM757w1jGLOGtgNRreEysqQEvG88ctTz5Lh4b-jcdog3DGSHs3bqIDSwo-_elPMvoeAWBxlGRPC5K",
      "https://lh3.googleusercontent.com/aida/ALJJyrClCSGaOfpnnr4keDVOlUvScJ7IzmArSxzO2ztI2tzgRqxeUehgPQ0OPJpJMuvVAQo2KRxc2CWiSonM0WS8Y6DNLJweyoy5J_hwelcCCNxPyvD3OObmhbam4jQWRQI6FXX6WlgmfmpeG1lTWD5wfE80L79N5jN40Db65nUj4npEsBvfuGzzjquKX-I2kqqzLl2vjccQviDDnxbA6ZyUKE47ndbHClTVjkJJCvxcXfinMyhzA6ZY6PNq",
    ],
    ingredients: "Amla (Emblica officinalis), Haritaki (Terminalia chebula), Bibhitaki (Terminalia bellirica).",
  },
  {
    id: "prod-dashmool-oil",
    slug: "dashmool-oil",
    name: "Dashmool Oil",
    category: "Oils",
    categorySlug: "oils",
    shortDescription: "Traditional ten-root oil for warm massage",
    description:
      "Classical ten-root abhyanga oil prepared by simmering Dashmool decoction with cold-pressed sesame oil in brass vessels over a slow flame.",
    price: 380,
    defaultPackSize: "100ml",
    variants: [
      { label: "100ml", price: 380 },
      { label: "200ml", price: 700 },
    ],
    rating: 4.7,
    featured: true,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrB3zxJ7JXVAigVpCtX_l9Z5y9GdQ2MG3lZ_JVGHhKYE7vX9S1VrOmYTpdTG18ivq_dK4JpwS-LyUB8VEs7woi61gEjfe8HolLV9SJccO-esxct5B7O_5QX59ts0Vr2EC1yDMenMg0L3OxIVkY1gviWXlxat3IE9dxNoHX4OSMgn9dIzBluXIqNtna4HhL3Uftad7Dpmcya9P3sHmp5PvkQ-vwRRfnQpwDnUzUsbfwRcS-86Mt01VPep",
    ],
    ingredients: "Cold-pressed Til (Sesame) Oil infused with classical Dashmool (ten-root) decoction.",
    suggestedRitual: "Warm gently before applying for traditional abhyanga massage.",
  },
  {
    id: "prod-tulsi-herb",
    slug: "tulsi-herb",
    name: "Tulsi Herb",
    category: "Raw Herbs",
    categorySlug: "raw-herbs",
    shortDescription: "Shade-dried whole holy basil leaves",
    description:
      "Whole holy basil leaves harvested from partner farms and cured in the shade to retain their natural aroma and botanical character.",
    price: 150,
    defaultPackSize: "50g",
    variants: [
      { label: "50g", price: 150 },
      { label: "100g", price: 280 },
    ],
    rating: 4.8,
    featured: false,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrB5zmmUKnN16RzJaobOpiRB5fBZeZpaDgE4pD3o0etUapk9jO-LBxo_z_y39HU5OBGmrHDcFealsQJkQbWGwLOzroHECEwJ7mMGc0-ajCeElDLTf72SirhQb5CTBLTXQ2loXSB5ldHiOTOs0wkIU5Bb5WgcZJOH5ILu1LBOJnJagjWur5LO9ZjM9JGNq0VzCLYAgL4sVyXUJi1LqQ9GD8NDgAj3eLcym55buj7gHEsPFZ8VTFeC",
    ],
    ingredients: "100% shade-dried whole Tulsi (Ocimum tenuiflorum) leaves.",
  },
  {
    id: "prod-shatavari-churna",
    slug: "shatavari-churna",
    name: "Shatavari Churna",
    category: "Churna",
    categorySlug: "churna",
    shortDescription: "Wild asparagus root powder in amber glass",
    description:
      "Carefully cleaned, shade-dried, and stone-milled Shatavari root powder packed in recyclable amber glass jars.",
    price: 290,
    defaultPackSize: "50g",
    variants: [
      { label: "50g", price: 290 },
      { label: "100g", price: 540 },
    ],
    rating: 4.8,
    featured: false,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrBtHUy94lbIgJyp2LDh6IokpfaA5SLTqLAuMXyqiq-Kz41eQ0nk5zCiX1UqPD3FEO63X0EN5lVFNXQ0nZGczJLi79fqoNrcpvAhPx9Qfgl2EodEhNMSaZ-kCWkf351pkvooMtWjcQxgZO1s9U8p4t0WkAnWZlHh9kWYpAy0FfSvQiG4fU9osFNwc5m91aPLX84Nm3Zu9yJ972cAqpMbHDiIWjN95HWiUb2wLgLJWR-aMzMQWNRdQlZ1b6xiQg",
    ],
    ingredients: "100% pure Shatavari (Asparagus racemosus) root powder.",
  },
  {
    id: "prod-giloy-tablets",
    slug: "giloy-tablets",
    name: "Giloy Tablets",
    category: "Tablets",
    categorySlug: "tablets",
    shortDescription: "Pure Guduchi stem extract tablets",
    description:
      "Measured tablets crafted from pure Guduchi stem extract in small batches with no synthetic binders or artificial coatings.",
    price: 220,
    defaultPackSize: "60 tabs",
    variants: [
      { label: "60 tabs", price: 220 },
      { label: "120 tabs", price: 410 },
    ],
    rating: 4.7,
    featured: false,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrCmE54LmyJv9RXwUJyVZ53frfd5CHbqUVk_bMbD3BhxrmCSmZZGlU2x3GiHfxVVO4XDpFmZvSJRsyEP7udtlXe68z0T2_Bzmm3YIrgVqbhLYh4X6JxXkrzblia9s76_jMEQtupE7blCmF0werpxZBCD7iODY0rxTW1W2BMeaEOhvELNdbtoR9WgDsHCOacRD5PK-qkjZkZVbK1owQ8e51tzIsc1rlP_7D28W5IWt_YvMvEn1-jvLE7ljA",
    ],
    ingredients: "Guduchi (Tinospora cordifolia) stem extract.",
  },
  {
    id: "prod-brahmi-oil",
    slug: "brahmi-oil",
    name: "Brahmi Oil",
    category: "Oils",
    categorySlug: "oils",
    shortDescription: "Cooling Bacopa botanical infusion",
    description:
      "Traditional cooling Bacopa infusion prepared in a pure sesame oil base over a gentle flame, bottled in amber glass.",
    price: 320,
    defaultPackSize: "100ml",
    variants: [
      { label: "100ml", price: 320 },
      { label: "200ml", price: 590 },
    ],
    rating: 4.8,
    featured: false,
    images: [
      "https://lh3.googleusercontent.com/aida/ALJJyrByvDRoAnjjs4zK-oYPm0ytn8BTKWRAlchzU05Yo-0ZleBd2sRIGbKlq-nHEr6WOQaJdNPpKYv7qKN2sv2UNwQCQKOH9ricEj8YJHY86R9zJxQhm1CAZBz0BfpQ0SxM34x26PJEXB8wB-ipBfxUtdgdyULYaDEdZBRu4hONTeBvumcRWdHeoiPstsCmjRbW-EjcIpjKYY4N3zWm1ouii7wnWAFGbacXsNAhdf-3-vhFBJZouodH",
    ],
    ingredients: "Cold-pressed Til (Sesame) Oil, Brahmi (Bacopa monnieri).",
    suggestedRitual: "Massage a few drops onto the scalp and temples as part of an evening routine.",
  },
];

export const COUPONS: Coupon[] = [
  {
    code: "WELCOME10",
    type: "percentage",
    value: 10,
    maxDiscount: 150,
    minOrder: 499,
    description: "10% off (max ₹150) on orders above ₹499",
  },
  {
    code: "FESTIVE15",
    type: "percentage",
    value: 15,
    maxDiscount: 300,
    minOrder: 999,
    description: "15% off (max ₹300) on orders above ₹999",
  },
  {
    code: "FLAT100",
    type: "flat",
    value: 100,
    minOrder: 799,
    description: "Flat ₹100 off on orders above ₹799",
  },
];
