import { ChevronDown, ListFilter, Search } from "lucide-react";
import type { Ref } from "react";

interface DirectoryFiltersProps {
  search: string;
  searchInputRef: Ref<HTMLInputElement>;
  category: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function DirectoryFilters({
  search,
  searchInputRef,
  category,
  categories,
  onSearchChange,
  onCategoryChange,
}: DirectoryFiltersProps) {
  return (
    <div
      className="filter-bar grid gap-3 sm:grid-cols-[minmax(0,1fr)_240px]"
      role="search"
      aria-label="Provider directory"
    >
      <label className="filter-field">
        <Search className="field-icon" size={20} aria-hidden="true" />
        <span className="sr-only">Search providers</span>
        <input
          ref={searchInputRef}
          className="filter-input"
          type="search"
          placeholder="Search by name, category, or city"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <label className="filter-field">
        <ListFilter className="field-icon" size={19} aria-hidden="true" />
        <span className="sr-only">Category</span>
        <select
          className="filter-input category-input"
          value={category}
          disabled={categories.length === 0}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown className="field-chevron" size={16} aria-hidden="true" />
      </label>
    </div>
  );
}
