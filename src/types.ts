export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  color: string; // Tailwind class color for buttons/badges
  accentColor: string; // Hex or style color
  specifications: { label: string; value: string }[];
  varieties: { name: string; description: string; image?: string }[];
  features: string[];
}

export interface QuoteRequest {
  fullName: string;
  email: string;
  companyName: string;
  phone: string;
  productCategory: 'coffee' | 'livestock' | 'fruits' | 'all';
  estimatedVolume: string;
  destinationCountry: string;
  additionalMessage: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
