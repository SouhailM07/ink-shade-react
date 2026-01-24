import { createContext, useContext, useState } from "react";

let CategoriesContext: any = createContext([]);

export default function CategoriesContextProvider({ children }) {
  interface categories_i {
    id: number;
    name: string;
    slug: string;
    description: string;
    image: string;
  }

  let [categories, setCategories] = useState<categories_i[]>([]);
  return (
    <CategoriesContext.Provider value={{ categories, setCategories }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export const useCategoriesContext = () => useContext(CategoriesContext);
