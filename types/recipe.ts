export type Ingredient = {
  name: string;
  nameDe: string; // German search term for Rewe
  quantity: number;
  unit: string; // for example "g", "tbsp", "pack", or "piece" for counted items
  optional: boolean; // true if the recipe works without it
  notes?: string; // extra shopping detail, only where needed
  preferences?: string[]; // what to look for when choosing a product, for example "lactose-free"
  assumedAtHome?: boolean; // probably already at home: the agent asks before adding it to the basket
};

export type Recipe = {
  id: string;
  name: string;
  photo: string; // path to the photo inside public/
  photoCredit: string; // photographer and licence, empty until photos are chosen
  cookingTimeMinutes?: number; // left out until the times are known
  category?: string; // the kind of dish, for example "pasta" or "fish": the agent uses it to pick a varied week
  portions: number;
  ingredients: Ingredient[];
};
