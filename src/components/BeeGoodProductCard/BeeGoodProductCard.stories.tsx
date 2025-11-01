import type { Meta, StoryObj } from "@storybook/react";
import BeeGoodProductCard from "./BeeGoodProductCard";

const meta: Meta<typeof BeeGoodProductCard> = {
  title: "BeeGood/ProductCard",
  component: BeeGoodProductCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BeeGoodProductCard>;

export const Default: Story = {
  args: {
    imageUrl:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    title: "Produktname",
    price: "7,99 Euro",
    priceLabel: "Preis",
    addToCartText: "In den Warenkorb",
  },
};

export const WithBioLabel: Story = {
  args: {
    imageUrl:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    title: "Produktname",
    price: "11,20 Euro",
    priceLabel: "Preis",
    label: "bio",
    labelColor: "success" as const, // Green label
    rating: 3,
    description:
      "Copytext bla bla blaCopytext bla bla Copytext bla bla blaCopytext bla bla Copytext bla bla blaCopytext bla bla",
    onAddToCart: () => alert("In den Warenkorb!"),
    onToggleFavorite: () => alert("Favorit!"),
    addToCartText: "In den Warenkorb",
  },
};

export const WithLabel: Story = {
  args: {
    imageUrl:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    title: "Premium Organic Honey",
    description: "Pure, unprocessed honey sourced from local beekeepers.",
    price: "$32.99",
    label: "Organic",
    rating: 5,
    onAddToCart: () => alert("Added to cart!"),
    onToggleFavorite: () => alert("Toggled favorite!"),
  },
};

export const FullFeatures: Story = {
  args: {
    imageUrl:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    title: "Limited Edition Lavender Honey",
    description: "A rare and exquisite honey with unique floral experience.",
    price: "$45.00",
    priceLabel: "Special Price",
    label: "Limited",
    rating: 5,
    onAddToCart: () => alert("Added to cart!"),
    onToggleFavorite: () => alert("Toggled favorite!"),
    isFavorite: false,
    addToCartText: "Buy Now",
  },
};

export const FigmaAuthentic: Story = {
  args: {
    imageUrl:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    title: "Produktname",
    price: "11,20 Euro",
    priceLabel: "Preis",
    label: "bio",
    labelColor: "success" as const,
    rating: 3,
    description:
      "Copytext bla bla blaCopytext bla bla Copytext bla bla blaCopytext bla bla Copytext bla bla blaCopytext bla bla",
    onAddToCart: () => alert("In den Warenkorb!"),
    onToggleFavorite: () => alert("Favorit!"),
    addToCartText: "In den Warenkorb",
    isFavorite: false,
  },
};
