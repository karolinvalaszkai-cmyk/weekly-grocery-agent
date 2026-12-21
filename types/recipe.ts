export type Ingredient = {
  name: string;
  nameDe: string; // German search term for Rewe
  quantity: number;
  unit: string; // for example "g", "tbsp", "pack", or "piece" for counted items
  optional: boolean; // true if the recipe works without it
  notes?: string; // extra shopping detail, only where needed
  preferences?: string[]; // what to look for when choosing a product, for example "lactose-free"
};

export type Recipe = {
  id: string;
  name: string;
  photo: string; // path to the photo inside public/
  photoCredit: string; // photographer and licence, empty until photos are chosen
  cookingTimeMinutes?: number; // left out until the times are known
  portions: number;
  ingredients: Ingredient[];
};
