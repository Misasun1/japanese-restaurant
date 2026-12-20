import { Ingredient } from "./ingredient.model";

export interface MenuItem{
    id: number;
    name: string;
    description: string;
    price: number;
    category: 'Vorspeisen' | 'Hauptspeisen' | 'Mehlspeisen'| 'Getränke';
    image: string;
    ingredients: Ingredient[];
    available: boolean;
}