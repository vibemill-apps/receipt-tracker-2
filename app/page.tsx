"use client";

import { useState } from "react";
import Card from "@/lib/components/Card";
import FilterBar from "@/lib/components/FilterBar";
import { receiptCards } from "@/lib/data";

export default function Home() {
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = Array.from(new Set(receiptCards.map((c) => c.category)));

  const filtered = receiptCards.filter((card) => {
    const matchesCategory = !filterCategory || card.category === filterCategory;
    const matchesSearch =
      !searchQuery ||
      card.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.body.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (card.merchant && card.merchant.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Receipt Tracker</h1>
        <p className="text-gray-600 mt-1">
          Track recurring expenses by receipt photo and category — no manual entry.
        </p>
      </header>

      <FilterBar
        categories={categories}
        activeCategory={filterCategory}
        onCategoryChange={setFilterCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
        {filtered.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>
    </main>
  );
}
// good enough
