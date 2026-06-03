export type Attraction = {
  id: string;
  name: string;
  country: string;
  city: string;
  category: string;
  description: string;
  image_url: string;
  latitude: number;
  longitude: number;
  created_at?: string;
};

export type AttractionForm = Omit<Attraction, 'id' | 'created_at'>;
