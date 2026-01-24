import { createContext, useContext, useState } from "react";

const BooksContext = createContext<any>([]);

interface books_i {
  categories: { id: number; name: string; slug: string }[];
  date_created: Date;
  date_modified: Date;
  description: string;
  downloadable: boolean;
  downloads: any[];
  id: number;
  images: {
    id: number;
    name: string;
    alt: string;
    src: string;
    thumbnail: string;
  }[];
  name: string;
  regular_price: number;
  rating_count: number;
  stock_quantity: number;
  type: string;
  tags: any[];
}

export default function BooksContextProvider({ children }) {
  let [books, setBooks] = useState<books_i[]>([]);
  return (
    <BooksContext.Provider value={{ books, setBooks }}>
      {children}
    </BooksContext.Provider>
  );
}

export const useBooksContext = () => useContext(BooksContext);
