export type Ingredient = {
  name: string;
  quantity: number;
  unit: string; // for example "g", "tbsp", "pack", or "piece" for counted items
  optional: boolean; // true if the recipe works without it
  note?: string; // extra shopping detail, only where needed
};

export type Recipe = {
  id: string;
  name: string;
  photo: string; // path to the photo inside public/
  photoCredit: string; // photographer and licence, empty until photos are chosen
  portions: number;
  ingredients: Ingredient[];
};
