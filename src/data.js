import gloss from "./assets/gloss.jpg";
import highlighter from "./assets/highlighter.jpg";

const products = [
  {
    id: 1,
    name: "Luxury Lip Gloss",
    price: 45,
    image: gloss,
    description: "Give your lips the ultimate pampering with our Luxury Lip Gloss. This premium gloss provides a stunning, high-shine finish while nourishing your lips with Vitamin E and moisturizing oils. The non-sticky formula glides on smoothly, leaving your lips soft, supple, and beautifully hydrated. Available in a range of stunning shades that complement every skin tone.",
    details: [
      "Long-lasting hydration",
      "Vitamin E enriched formula",
      "Non-sticky finish",
      "Cruelty-free",
      "Net weight: 8ml"
    ]
  },
  {
    id: 2,
    name: "Glow Highlighter",
    price: 60,
    image: highlighter,
    description: "Achieve that coveted radiant glow with our Glow Highlighter. This silky powder highlighter blends effortlessly into the skin, creating a natural, luminous sheen that catches light from every angle. Infused with light-reflecting pearls, it enhances your cheekbones, brow bone, and collarbone for an ethereal, glass-skin effect. Buildable intensity for both subtle day looks and dramatic evening glamour.",
    details: [
      "Ultra-fine shimmer particles",
      "Silky powder formula",
      "Suitable for all skin types",
      "Vegan and cruelty-free",
      "Net weight: 10g"
    ]
  }
];

export default products;
