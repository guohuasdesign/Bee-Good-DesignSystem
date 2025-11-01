import React from "react";
import "./BeeGoodProductCard.css";

export type BeeGoodProductCardProps = {
  imageUrl: string;
  title: string;
  description?: string;
  price: string;
  priceLabel?: string;
  label?: string;
  labelColor?: "default" | "success"; // "success" for green bio label
  rating?: number;
  maxRating?: number;
  onAddToCart?: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  addToCartText?: string;
  showImage?: boolean;
  showIcons?: boolean;
};

export default function BeeGoodProductCard({
  imageUrl,
  title,
  description,
  price,
  priceLabel = "Preis",
  label,
  labelColor = "default",
  rating,
  maxRating = 5,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  showImage = true,
  showIcons = true,
  addToCartText = "Add to Cart",
}: BeeGoodProductCardProps) {
  const renderFlowers = () => {
    if (!rating) return null;

    const flowers: React.ReactElement[] = [];
    for (let i = 1; i <= maxRating; i++) {
      flowers.push(
        <span
          key={i}
          className={`beegoodproductcard__flower ${
            i <= rating
              ? "beegoodproductcard__flower--filled"
              : "beegoodproductcard__flower--empty"
          }`}
        >
          🌸
        </span>
      );
    }
    return flowers;
  };

  return (
    <div className="beegoodproductcard">
      {showImage && (
        <div className="beegoodproductcard__image-container">
          <img
            src={imageUrl}
            alt={title}
            className="beegoodproductcard__image"
          />
          {label && (
            <div
              className={`beegoodproductcard__label beegoodproductcard__label--${labelColor}`}
            >
              {label}
            </div>
          )}
          {onToggleFavorite && showIcons && (
            <button
              onClick={onToggleFavorite}
              className={`beegoodproductcard__heart-button ${
                isFavorite ? "beegoodproductcard__heart-button--active" : ""
              }`}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              <svg
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="beegoodproductcard__heart-icon"
              >
                <path
                  d="M9 14.5L8.175 13.755C4.05 10.005 1.5 7.695 1.5 4.875C1.5 2.565 3.315 0.75 5.625 0.75C6.93 0.75 8.19 1.41 9 2.43C9.81 1.41 11.07 0.75 12.375 0.75C14.685 0.75 16.5 2.565 16.5 4.875C16.5 7.695 13.95 10.005 9.825 13.755L9 14.5Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          )}
        </div>
      )}

      <div className="beegoodproductcard__content">
        <h3 className="beegoodproductcard__title">{title}</h3>

        {description && (
          <p className="beegoodproductcard__description">{description}</p>
        )}

        {rating && (
          <div className="beegoodproductcard__rating">{renderFlowers()}</div>
        )}

        <div className="beegoodproductcard__price-container">
          <p className="beegoodproductcard__price-label">{priceLabel}</p>
          <p className="beegoodproductcard__price">{price}</p>
        </div>

        <div className="beegoodproductcard__actions">
          <button onClick={onAddToCart} className="beegoodproductcard__button">
            {addToCartText}
            <span className="beegoodproductcard__button-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.66667 4.66667V3.33333C4.66667 1.86667 5.86667 0.666667 7.33333 0.666667H8.66667C10.1333 0.666667 11.3333 1.86667 11.3333 3.33333V4.66667M2 4.66667H14L13.3333 12.6667C13.3333 13.7713 12.4379 14.6667 11.3333 14.6667H4.66667C3.56204 14.6667 2.66667 13.7713 2.66667 12.6667L2 4.66667Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
