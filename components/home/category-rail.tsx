"use client";

import { Armchair, BookOpen, Camera, Coffee, Headphones, House, Shirt, Sparkles } from "lucide-react";
import { categories } from "@/lib/data";
import { cn } from "@/lib/cn";
import type { Category } from "@/lib/types";

const icons = {
  sparkles: Sparkles,
  camera: Camera,
  armchair: Armchair,
  house: House,
  shirt: Shirt,
  "book-open": BookOpen,
  coffee: Coffee,
  headphones: Headphones,
};

export function CategoryRail({
  selected,
  onSelect,
}: {
  selected: Category | "All";
  onSelect: (category: Category | "All") => void;
}) {
  return (
    <section className="category-section" aria-labelledby="category-heading">
      <div className="container">
        <div className="category-section__heading">
          <h2 id="category-heading">Browse by category</h2>
          <span>Find your next good thing</span>
        </div>
        <div className="category-rail" role="group" aria-label="Product categories">
          {categories.map((category) => {
            const Icon = icons[category.icon as keyof typeof icons];
            return (
              <button
                key={category.label}
                type="button"
                className={cn("category-chip", selected === category.label && "is-active")}
                onClick={() => onSelect(category.label)}
                aria-pressed={selected === category.label}
              >
                <span className="category-chip__icon"><Icon size={19} aria-hidden="true" /></span>
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
