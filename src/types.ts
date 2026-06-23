export interface Review {
  id: string;
  rating: number;
  text: string;
  author: string;
  date?: string;
  role?: string;
}

export interface MenuItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "chai" | "coffee" | "shakes" | "mocktails" | "burgers" | "snacks" | "specials";
  image: string;
  durationString?: string; // Cinema-style: "Directed by Craft • 120 Calories"
  tags?: string[];
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
}

export interface MovieScene {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  duration: number; // in ms
}
