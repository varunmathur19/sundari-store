"use client";

import { useCategory, subcategoryGroups } from "@/context/CategoryContext";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const icons: Record<string, string> = {
  "Top": "👕",
  "Bottoms": "👖",
  "Dresses": "👗",
  "Co-ord Sets": "👯",
  "Night Suits": "🌙",
  "Ethnic": "🕌",
  "Fashion": "✨",
};

export default function CategoryBar() {
  const { category, setActiveSubcategory } = useCategory();
  const router = useRouter();

  const groups = Object.keys(subcategoryGroups[category]);

  const handleGroupClick = (group: string) => {
    // For simplicity, clicking a group in the bar takes you to all products 
    // or we could filter by the first subcategory in that group.
    // Let's set subcategory to 'all' but we could make it smarter.
    setActiveSubcategory("all");
    router.push("/products");
  };

  return (
    <div className="bg-white border-b border-lotus-border/30 overflow-x-auto no-scrollbar py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center min-w-max gap-8 sm:gap-12">
        {groups.map((group, index) => (
          <motion.button
            key={group}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => handleGroupClick(group)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-lotus-bg flex items-center justify-center text-2xl group-hover:bg-lotus-pink/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm border border-lotus-border/50">
              {icons[group] || "✨"}
            </div>
            <span className="text-[11px] sm:text-xs font-bold text-lotus-text-secondary group-hover:text-lotus-pink transition-colors">
              {group}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
