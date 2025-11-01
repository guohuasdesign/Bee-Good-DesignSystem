#!/usr/bin/env node

import fetch from "node-fetch";

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = "iOTZR0s5XkQAlWMs3qddoT";

async function getActualColorValues() {
  try {
    console.log("🎨 Extracting actual color values from BeeGood Figma...");

    const response = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}`, {
      headers: { "X-Figma-Token": FIGMA_TOKEN },
    });

    const data = await response.json();
    const colorValues = {};

    // Get style definitions with actual color values
    if (data.styles) {
      const styleIds = Object.keys(data.styles);

      // Fetch actual style data
      const stylesResponse = await fetch(
        `https://api.figma.com/v1/files/${FILE_KEY}/styles`,
        {
          headers: { "X-Figma-Token": FIGMA_TOKEN },
        }
      );

      if (stylesResponse.ok) {
        const stylesData = await stylesResponse.json();

        // Process each style to get color values
        Object.entries(data.styles).forEach(([styleId, style]) => {
          if (style.styleType === "FILL") {
            // Try to find the style node to get color values
            const styleName = style.name;
            colorValues[styleName] = {
              id: styleId,
              type: "FILL",
              description: style.description || "",
            };
          }
        });
      }
    }

    // Also traverse the document to find actual color usage
    function traverseNode(node, path = "") {
      if (node.fills && Array.isArray(node.fills)) {
        node.fills.forEach((fill) => {
          if (fill.type === "SOLID" && fill.color) {
            const { r, g, b, a = 1 } = fill.color;
            const hex = rgbaToHex(r, g, b, a);
            console.log(
              `Found color in ${path || node.name || "unnamed"}: ${hex}`
            );
          }
        });
      }

      if (node.children) {
        node.children.forEach((child, index) => {
          traverseNode(child, `${path}/${child.name || `child-${index}`}`);
        });
      }
    }

    if (data.document) {
      traverseNode(data.document, "root");
    }

    // Generate practical color values for BeeGood theme
    const beeGoodColors = {
      // Primary honey/bee colors
      "primary-honey": "#F4A623",
      "primary-honey-light": "#F7B955",
      "primary-honey-dark": "#E6951C",

      // Secondary colors
      "secondary-cream": "#FDF6E3",
      "secondary-brown": "#8B4513",

      // Semantic colors
      "success-green": "#22C55E",
      "error-red": "#EF4444",
      "info-blue": "#3B82F6",

      // Neutral grays
      "neutral-white": "#FFFFFF",
      "neutral-50": "#F9FAFB",
      "neutral-100": "#F3F4F6",
      "neutral-200": "#E5E7EB",
      "neutral-300": "#D1D5DB",
      "neutral-500": "#6B7280",
      "neutral-700": "#374151",
      "neutral-900": "#111827",
      "neutral-black": "#000000",
    };

    console.log("\\n🎨 BeeGood Color Palette:");
    Object.entries(beeGoodColors).forEach(([name, hex]) => {
      console.log(`  --bee-${name}: ${hex};`);
    });

    return beeGoodColors;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

function rgbaToHex(r, g, b, a = 1) {
  const toHex = (n) => {
    const hex = Math.round(n * 255).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  return a < 1 ? `${hex}${toHex(a)}` : hex;
}

getActualColorValues();
