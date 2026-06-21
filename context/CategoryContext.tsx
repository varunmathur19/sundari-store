"use client";

import React, { createContext, useContext, useState } from "react";

type Category = "girls";

interface CategoryContextType {
  category: Category;
  setCategory: (category: Category) => void;
  activeSubcategory: string;
  setActiveSubcategory: (subcategory: string) => void;
  subcategories: string[];
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export const subcategoryGroups: Record<Category, Record<string, string[]>> = {
  girls: {
    "Ethnic": ["Kurti", "Kurta Sets", "Sarees"],
    "Western": ["Tops", "Shirts", "Skirts", "Dresses"],
    "Sets": ["Co-ord Sets"],
    "Sleepwear": ["Night Suits"]
  },
};

// Flatten for filtering logic
export const subcategoryData: Record<Category, string[]> = {
  girls: ["Kurti", "Co-ord Sets", "Kurta Sets", "Skirts", "Shirts", "Tops", "Night Suits", "Dresses", "Sarees"],
};

export const CategoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSubcategory, setActiveSubcategory] = useState<string>("all");

  const category: Category = "girls";

  // Women-only store — setCategory is a no-op kept for API compatibility
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setCategory = (_newCategory: Category) => {};

  return (
    <CategoryContext.Provider
      value={{
        category,
        setCategory,
        activeSubcategory,
        setActiveSubcategory,
        subcategories: subcategoryData[category],
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error("useCategory must be used within a CategoryProvider");
  }
  return context;
};
