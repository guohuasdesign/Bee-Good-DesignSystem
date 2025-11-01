import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { BeeGoodButton } from "../components/BeeGoodButton/BeeGoodButton";
import BeeGoodProductCard from "../components/BeeGoodProductCard/BeeGoodProductCard";

// Component to showcase both BeeGood components together
const BeeGoodShowcase = () => {
  return (
    <div
      style={{
        padding: "32px",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        fontFamily: "Montserrat, sans-serif",
      }}
    >
      <div style={{ marginBottom: "48px", textAlign: "center" }}>
        <h1
          style={{
            color: "#0b3c49",
            fontSize: "32px",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          BeeGood Design System
        </h1>
        <p
          style={{
            color: "#073643",
            fontSize: "18px",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          A complete design system using authentic colors and design tokens from
          the BeeGood Figma file.
        </p>
      </div>

      <div style={{ marginBottom: "48px" }}>
        <h2
          style={{
            color: "#0b3c49",
            fontSize: "24px",
            fontWeight: 600,
            marginBottom: "24px",
          }}
        >
          Buttons
        </h2>
        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <BeeGoodButton variant="filled" size="large">
            Primary Action
          </BeeGoodButton>
          <BeeGoodButton variant="outline" size="medium">
            Secondary Action
          </BeeGoodButton>
          <BeeGoodButton variant="text-only" size="small">
            Tertiary Action
          </BeeGoodButton>
          <BeeGoodButton variant="filled" size="medium" disabled>
            Disabled
          </BeeGoodButton>
        </div>
      </div>

      <div>
        <h2
          style={{
            color: "#0b3c49",
            fontSize: "24px",
            fontWeight: 600,
            marginBottom: "24px",
          }}
        >
          Product Cards
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            maxWidth: "1200px",
          }}
        >
          <BeeGoodProductCard
            imageUrl="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=280&h=200&fit=crop&crop=center"
            title="Premium Wildflower Honey"
            description="Pure, unprocessed honey sourced from local wildflower meadows with a rich, complex flavor profile."
            price="$24.99"
            label="Organic"
            rating={5}
            onAddToCart={() => alert("Added to cart!")}
            onToggleFavorite={() => alert("Toggled favorite!")}
          />

          <BeeGoodProductCard
            imageUrl="https://images.unsplash.com/photo-1623018697148-8350cf18e64e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735"
            title="Manuka Honey UMF 15+"
            description="Authentic New Zealand Manuka honey with certified UMF rating, known for its unique antibacterial properties."
            price="$89.99"
            priceLabel="Premium Price"
            label="Limited"
            rating={4}
            onAddToCart={() => alert("Added to cart!")}
            onToggleFavorite={() => alert("Toggled favorite!")}
            isFavorite={true}
            addToCartText="Buy Now"
          />

          <BeeGoodProductCard
            imageUrl="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=280&h=200&fit=crop&crop=center"
            title="Raw Clover Honey"
            description="Unfiltered clover honey with natural crystallization, maintaining all the beneficial enzymes and nutrients."
            price="$18.50"
            rating={4}
            onAddToCart={() => alert("Added to cart!")}
            onToggleFavorite={() => alert("Toggled favorite!")}
          />
        </div>
      </div>
    </div>
  );
};

export default {
  title: "BeeGood/Showcase",
  component: BeeGoodShowcase,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export const DesignSystemShowcase = {
  render: () => <BeeGoodShowcase />,
};
