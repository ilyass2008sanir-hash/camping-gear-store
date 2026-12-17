export type ProductImage = {
  url: string
  alt: string
  angle: 'front' | 'detail' | 'in-use'
}

export type ProductVariant = {
  id: string
  name: string
  price: number
  inStock: boolean
}

export type Product = {
  id: string
  name: string
  tagline: string
  description: string
  keySpecs: Array<{ label: string; value: string }>
  whatInBox: string[]
  careTips: string[]
  images: ProductImage[]
  variants: ProductVariant[]
  category: string
  weight: string
  materials: string[]
  currency: string
}

export const WHATSAPP_NUMBER = "212708211008"
export const whatsappBase = `https://wa.me/${WHATSAPP_NUMBER}`

export function buildWhatsAppLink(message: string): string {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppLink(product: Product, variantName?: string, price?: number): string {
  const detail = variantName ? ` (${variantName})` : ""
  const priceText = price ? ` - ${price} DH` : ""
  return buildWhatsAppLink(
    `Bonjour, je souhaite commander : ${product.name}${detail}${priceText}. Pouvez-vous me confirmer la disponibilité et les modalités de livraison ?`
  )
}

export function buildCartWhatsAppLink(items: Array<{
  name: string
  variantName?: string
  quantity: number
  price: number
  currency: string
}>): string {
  const lines = items.map(
    (it, i) =>
      `${i + 1}. ${it.name}${it.variantName ? ` (${it.variantName})` : ""} x${it.quantity} — ${it.price * it.quantity} ${it.currency}`
  )
  const total = items.reduce((s, it) => s + it.price * it.quantity, 0)
  const message =
    `Bonjour, je souhaite commander :\n` +
    lines.join("\n") +
    `\n\nTotal : ${total} ${items[0]?.currency ?? "DH"}\n\nVeuillez me confirmer la livraison.`
  return buildWhatsAppLink(message)
}

type DeliveryInfo = {
  prenom: string
  nom: string
  adresse: string
  telephone?: string
}

export function buildOrderWhatsAppLink(
  items: Array<{
    name: string
    variantName?: string
    quantity: number
    price: number
  }>,
  deliveryInfo: DeliveryInfo,
  shippingMethod: "express" | "standard",
  total: number
): string {
  const itemLines = items.map(
    (it, i) =>
      `${i + 1}. ${it.name}${it.variantName ? ` (${it.variantName})` : ""} x${it.quantity} — ${it.price * it.quantity} DH`
  )
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0)
  const shippingCost = shippingMethod === "express" ? 20 : 0
  const shippingName = shippingMethod === "express" ? "Livraison Express" : "Livraison Standard"

  const message =
    `Bonjour, je souhaite passer la commande :\n\n` +
    `🛒 PRODUITS :\n` +
    itemLines.join("\n") +
    `\n\n💰 RÉCAPITULATIF :\n` +
    `Sous-total : ${subtotal} DH\n` +
    `${shippingName} : ${shippingCost} DH\n` +
    `TOTAL : ${total} DH\n\n` +
    `📦 LIVRAISON :\nPrenom : ${deliveryInfo.prenom}\nNom : ${deliveryInfo.nom}\nAdresse : ${deliveryInfo.adresse}${deliveryInfo.telephone ? `\nTéléphone : ${deliveryInfo.telephone}` : ""}\n\n` +
    `Merci de me confirmer la livraison.`

  return buildWhatsAppLink(message)
}

export const products: Product[] = [
  {
    id: "1",
    name: "Sac de Couchage",
    tagline: "Confortable, compact et léger — votre cocon pour toutes les nuits",
    description:
      "Conçu pour les nuits fraîches, ce sac de couchage se glisse dans une pochette minuscule grâce à sa fabrication 3R. Sa doublure polaire douce et sa forme cocon limitent les pertes de chaleur, tandis que le zip à glissière large évite les accrocs. Idéal pour le bivouac et la randonnée.",
    keySpecs: [
      { label: "Température confort", value: "5°C" },
      { label: "Poids", value: "0,9 kg" },
      { label: "Dimensions (rangé)", value: "20 × 35 cm" },
      { label: "Matière", value: "Polaire + TPU 3R" },
    ],
    whatInBox: [
      "Sac de couchage",
      "Pochette de compression",
      "Sac à linge intérieur",
      "Guide de rangement",
    ],
    careTips: [
      "Aérir et sécher après chaque usage",
      "Ranger en vrac dans son sac, jamais compressé longtemps",
      "Nettoyer en machine à 30°C sans assouplissant",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1558477280-1bfed08ea5db?auto=format&fit=crop&w=800&q=80",
        alt: "Sac de couchage bleu étalé au pied d'une montagne",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1706467998521-c100ef713a20?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la doublure polaire et le zip",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1546933734-b753f5c76e70?auto=format&fit=crop&w=800&q=80",
        alt: "Sac de couchage déployé sur un matelas, en situation de bivouac",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "1a", name: "Standard 5°C", price: 220, inStock: true },
      { id: "1b", name: "Hivernal -5°C", price: 220, inStock: true },
    ],
    category: "Couchage & Tente",
    weight: "0,9 kg",
    materials: ["Polaire RCT", "Membrane TPU 3R", "Zip YKK"],
    currency: "DH",
  },
  {
    id: "2",
    name: "Tente 2 personnes",
    tagline: "Facile à monter, imperméable — reposez-vous sereinement sous la nuit",
    description:
      "Cette tente à double paroi se monte en un clin d'œil grâce à ses sardines auto-bloquantes et sa structure légère. Sa toile enduite 3000 mm résiste aux fortes averses, tandis que ses deux portes et sa chambre d'habitation spacieuse assurent confort et rangement. Un ancrage sûr même par vent.",
    keySpecs: [
      { label: "Capacité", value: "2 personnes" },
      { label: "Colonne d'eau", value: "3000 mm" },
      { label: "Poids", value: "2,1 kg" },
      { label: "Dimensions", value: "210 × 130 × 100 cm" },
    ],
    whatInBox: [
      "Toile + double paroi",
      "Mâts en alu 7001",
      "10 sardines auto-bloquantes",
      "Sac de transport",
    ],
    careTips: [
      "Ne jamais ranger mouillée",
      "Brosser les coutures après chaque sortie",
      "Vérifier les sardines avant l'usage",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1557031964-b2e47d075e75?auto=format&fit=crop&w=800&q=80",
        alt: "Tente bleue montée sur une pelouse",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1568925636419-1c795efe7d7a?auto=format&fit=crop&w=800&q=80",
        alt: "Vue intérieure de la chambre d'habitation",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1496545672447-f699b503d270?auto=format&fit=crop&w=800&q=80",
        alt: "Tente 2P plantée au sommet d'une falaise, en situation",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "2a", name: "Standard 2P", price: 300, inStock: true },
      { id: "2b", name: "Premium 2P + Auvent", price: 300, inStock: true },
    ],
    category: "Couchage & Tente",
    weight: "2,1 kg",
    materials: ["Toile PU 3000 mm", "Mâts alu 7001", "Zips étanches"],
    currency: "DH",
  },
  {
    id: "3",
    name: "Torche / Lampe frontale",
    tagline: "Puissante et rechargeable — éclairez vos pas sans limite",
    description:
      "Compacte et ultra-légère, cette lampe frontale rechargeable USB-C décline 5 modes lumineux jusqu'à 1200 lumens. Son autonomie de 30 heures en mode faible et son capteur de mouvement optionnel en font la compagne idéale pour la nuit en randonnée. Étanche IPX6 et anti-choc.",
    keySpecs: [
      { label: "Lumens", value: "1200" },
      { label: "Autonomie", value: "30 h (faible)" },
      { label: "Étanchéité", value: "IPX6" },
      { label: "Poids", value: "62 g" },
    ],
    whatInBox: [
      "Lampe frontale",
      "Câble USB-C",
      "Sangle ajustable",
      "Manuel",
    ],
    careTips: [
      "Recharger avant un long stockage",
      "N'utiliser que des adaptateurs certifiés",
      "Sécher après un usage sous la pluie",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1517457773273-412ec74a18cd?auto=format&fit=crop&w=800&q=80",
        alt: "Lampe frontale posée sur un fond neutre",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1788206857337-a6c63eafdacd?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la lentille LED et le bouton de commande",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1516825295207-81549bdd014c?auto=format&fit=crop&w=800&q=80",
        alt: "Lampe allumée sur un sentier de montagne, la nuit",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "3a", name: "Standard 1200 lm", price: 140, inStock: true },
      { id: "3b", name: "Premium + Banc de charge", price: 140, inStock: true },
    ],
    category: "Éclairage & Outils",
    weight: "62 g",
    materials: ["Coque ABS", "LED XHP", "Batterie Li-Po"],
    currency: "DH",
  },
  {
    id: "4",
    name: "Couteau de camping / multifonction",
    tagline: "Robuste et sécurisé — l'outil qui fait tout dans votre sac",
    description:
      "Une lame en acier inoxydable 440C, affûtage double tranchant et verrouillage à cran, combinée à 8 outils intégrés : pince, décapsuleur, scie, ciseaux… Le manche caoutchoucé anti-dérapant tient ferme même mouillé. Fiable, compact et sécurisé pour le transport.",
    keySpecs: [
      { label: "Lame", value: "10 cm (440C)" },
      { label: "Outils", value: "9 fonctions" },
      { label: "Poids", value: "190 g" },
      { label: "Manche", value: "Caoutchouc" },
    ],
    whatInBox: [
      "Couteau multifonction",
      "Pochette nylon",
      "Affûteur",
      "Manuel",
    ],
    careTips: [
      "Nettoyer la lame après chaque usage",
      "Ranger dans la pochette, pas dans la poche",
      "Huiler le pivot une fois par mois",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1588597575483-f4e43e191c94?auto=format&fit=crop&w=800&q=80",
        alt: "Couteau posé sur une table de bois",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1592066020953-4b41cc1e6d00?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la lame et le verrou",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1579232289876-ed4b4ffccb09?auto=format&fit=crop&w=800&q=80",
        alt: "Couteau en train de découper au camp",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "4a", name: "Standard", price: 140, inStock: true },
      { id: "4b", name: "Complet + Pochette + Affûteur", price: 140, inStock: true },
    ],
    category: "Éclairage & Outils",
    weight: "190 g",
    materials: ["Acier 440C", "Caoutchouc TPR", "Pochette Nylon"],
    currency: "DH",
  },
  {
    id: "5",
    name: "Matelas mousse de trekking",
    tagline: "Isolant, pliable et ultraléger — le confort sous votre litière",
    description:
      "Cette mousse à cellules fermées, pliable en 6 segments, isole du sol froid (R=2) et absorbe les chocs. Son revêtement antidérapant et son poids plume (280 g) en font l'accessoire parfait à glisser au fond de votre sac. Se roule, s'empile et se range en moins de 10 secondes.",
    keySpecs: [
      { label: "R-value", value: "2" },
      { label: "Épaisseur", value: "3 cm" },
      { label: "Poids", value: "280 g" },
      { label: "Dimensions", value: "180 × 50 × 3 cm" },
    ],
    whatInBox: [
      "Matelas mousse",
      "Sac de rangement",
      "Guide d'utilisation",
    ],
    careTips: [
      "Ranger à plat, jamais roulé longtemps",
      "Rincer et sécher en cas de contact avec le sel",
      "Éviter tout contact prolongé avec les solvants",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1546933734-b753f5c76e70?auto=format&fit=crop&w=800&q=80",
        alt: "Matelas mousse posé au sol, prêt à l'emploi",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1708105559945-ad5d6612c78c?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la texture à cellules fermées",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1706467998521-c100ef713a20?auto=format&fit=crop&w=800&q=80",
        alt: "Matelas plié et rangé dans un sac de bivouac",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "5a", name: "Standard 3 cm", price: 140, inStock: true },
      { id: "5b", name: "Épais 5 cm + Pochette", price: 140, inStock: true },
    ],
    category: "Couchage & Tente",
    weight: "280 g",
    materials: ["Mousse EVA/XPE", "Revêtement PVC"],
    currency: "DH",
  },
  {
    id: "6",
    name: "Kit / outils anti-insectes & rangement",
    tagline: "Moustiquaire, protection ou kit anti-insectes pratique — couvrez tous vos besoins",
    description:
      "Ce kit regroupe une moustiquaire universelle en 210D, un pulvérisateur de protection longue durée de 200 ml et une pochette zippée pour vos médicaments et petites affaires. Prêt à l'emploi, il couvre les besoins de 2 à 4 personnes et se glisse dans un sac de bivouac.",
    keySpecs: [
      { label: "Moustiquaire", value: "210D, 2P" },
      { label: "Protection", value: "Longue durée (12 h)" },
      { label: "Capacité", value: "4 personnes" },
      { label: "Poids", value: "420 g" },
    ],
    whatInBox: [
      "Moustiquaire + 8 sardines",
      "Spray 200 ml",
      "Pochette zippée",
      "Guide",
    ],
    careTips: [
      "Bien fixer la moustiquaire aux sardines",
      "Stocker le spray à l'abri de la chaleur",
      "Laver la moustiquaire au besoin",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1586806974602-38abd4296951?auto=format&fit=crop&w=800&q=80",
        alt: "Moustiquaire montée sur une tente de bivouac",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1516893623281-98535aaa2205?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la maille fine de la moustiquaire",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1747056032562-1c73b853a79d?auto=format&fit=crop&w=800&q=80",
        alt: "Moustiquaire déployée et prête à l'usage",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "6a", name: "Standard", price: 150, inStock: true },
      { id: "6b", name: "Complet + Trousse", price: 150, inStock: true },
    ],
    category: "Trekking & Protection",
    weight: "420 g",
    materials: ["Moustiquaire 210D", "Pochette PVC", "Spray 200 ml"],
    currency: "DH",
  },
  {
    id: "7",
    name: "Bâtons de marche",
    tagline: "Réglables et ergonomiques — portez vos épaules lourtes loin de vous",
    description:
      "Ces bâtons en alu 7075 se règlent de 60 à 125 cm en un clic grâce à leur système de molette. Les poignées caoutchoutees et les sangles ergonomiques répartissent la charge et épargnent vos épaules. Le frein de blocage et le patin interchangeable (neige/roche) s'adaptent à tous les terrains.",
    keySpecs: [
      { label: "Longueur", value: "60–125 cm" },
      { label: "Positions", value: "3 segments" },
      { label: "Poids", value: "420 g / paire" },
      { label: "Matière", value: "Alu 7075" },
    ],
    whatInBox: [
      "Paire de bâtons",
      "Patin neige + patin rock",
      "Poignées de transport",
      "Guide",
    ],
    careTips: [
      "Rincer après un usage en milieu salé",
      "Vérifier le blocage avant chaque descente",
      "Changer le patin dès qu'il est usé",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1607194383665-b75c341d03d0?auto=format&fit=crop&w=800&q=80",
        alt: "Bâton de marche adossé à un tronc",
        angle: "front",
      },
      {
        url: "https://images.unsplash.com/photo-1598609644050-27130cad94f6?auto=format&fit=crop&w=800&q=80",
        alt: "Gros plan sur la poignée et la sangle",
        angle: "detail",
      },
      {
        url: "https://images.unsplash.com/photo-1778248842805-54e75d813b49?auto=format&fit=crop&w=800&q=80",
        alt: "Randonneur équipé de deux bâtons dans une forêt",
        angle: "in-use",
      },
    ],
    variants: [
      { id: "7a", name: "1 Bâton Alu", price: 180, inStock: true },
      { id: "7b", name: "Paire Réglable + Pattes Neige", price: 180, inStock: true },
    ],
    category: "Trekking & Protection",
    weight: "420 g / paire",
    materials: ["Alu 7075", "Poignées caoutchouc", "Patin polyéthylène"],
    currency: "DH",
  },
]

export const CATEGORIES = [
  "Tout",
  "Couchage & Tente",
  "Éclairage & Outils",
  "Trekking & Protection",
]
