export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  priceLabel: string; // e.g. "₱12,500,000" or "$850,000"
  type: "sale" | "rent";
  status: "available" | "sold" | "pending";
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  featured: boolean;
  tags: string[]; // e.g. ["New Listing", "Pool", "City View"]
}

export interface Agent {
  name: string;
  title: string;
  phone: string;
  email: string;
}

