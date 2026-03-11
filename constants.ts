export const WHATSAPP_NUMBER = "+919876543210"; // Placeholder
export const WHATSAPP_LINK = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export interface Saree {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}

export const SAREES: Saree[] = [
  {
    id: 1,
    name: "Royal Banarasi Silk",
    category: "Banarasi",
    price: "₹1,200 / pc",
    image: "/images/saree-1.jpg",
    description: "Pure silk with intricate gold zari work. Perfect for weddings."
  },
  {
    id: 2,
    name: "Handloom Cotton",
    category: "Cotton",
    price: "₹450 / pc",
    image: "/images/saree-2.jpg",
    description: "Breathable hand-woven cotton for daily elegance."
  },
  {
    id: 3,
    name: "Elegant Red Chiffon",
    category: "Chiffon",
    price: "₹650 / pc",
    image: "/images/saree-3.jpg",
    description: "Lightweight and flowy chiffon with delicate embroidery."
  },
  {
    id: 4,
    name: "Kanjivaram Gold Border",
    category: "Kanjivaram",
    price: "₹1,500 / pc",
    image: "/images/saree-4.jpg",
    description: "Traditional Kanjivaram silk with rich temple borders."
  }
];
