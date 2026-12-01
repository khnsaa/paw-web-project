export interface CafeReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Cafe {
  id: string;
  name: string;
  area: string;
  address: string;
  rating: number;
  avgPrice: number;
  openHours: string;
  facilities: ('Wi-Fi Kencang' | 'Banyak Colokan' | 'Area Outdoor' | 'Mushola')[];
  description: string;
  image: string;
  reviews: CafeReview[];
}