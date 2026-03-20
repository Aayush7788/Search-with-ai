import React from 'react';

const SORT_LABELS = {
  price_asc: "Lowest Price First",
  price_desc: "Highest Price First",
  rating_desc: "Highest Rated First",
  rating_asc: "Lowest Rated First"
};

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function FilterBadges({ filter, onSuggestionClick }) {
  if (!filter) return null;

  const hasDidYouMeanOnly = 
    filter.didYouMean !== null && 
    filter.category === null && 
    filter.maxPrice === null && 
    filter.minRating === null && 
    filter.sortBy === null;

  const hasAnyFilter = 
    filter.category !== null || 
    filter.maxPrice !== null || 
    filter.minRating !== null || 
    filter.sortBy !== null;

  if (!hasAnyFilter && !filter.didYouMean) return null;

  return (
    <div className="filter-badges-container">
      {hasAnyFilter && (
        <div className="badges-row">
          {filter.category && (
            <div className="badge">
              🏷️ Category: {capitalize(filter.category)}
            </div>
          )}
          {filter.maxPrice !== null && (
            <div className="badge">
              💰 Max Price: ${filter.maxPrice}
            </div>
          )}
          {filter.minRating !== null && (
            <div className="badge">
              ⭐ Min Rating: {filter.minRating}+
            </div>
          )}
          {filter.sortBy && (
            <div className="badge">
              ⇅ Sort: {SORT_LABELS[filter.sortBy]}
            </div>
          )}
        </div>
      )}

      {filter.didYouMean && (
        <div 
          className="did-you-mean" 
          onClick={() => onSuggestionClick(filter.didYouMean)}
        >
          💡 {filter.didYouMean}
        </div>
      )}
    </div>
  );
}
