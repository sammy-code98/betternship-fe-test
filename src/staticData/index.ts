export interface ProductCardI {
  quantity: number;
  id: number;
  name: string;
  price: number;
}


export const products:ProductCardI[] = [
  {
    id: 1,
    name: "Notebook",
    price: 5.99,
    quantity: 0
  },
  {
    id: 2,
    name: "Pen",
    price: 1.49,
    quantity: 0
  },
  {
    id: 3,
    name: "Backpack",
    price: 29.99,
    quantity: 0
  },
];


