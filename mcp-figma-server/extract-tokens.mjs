#!/usr/bin/env node

import fetch from "node-fetch";

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = "iOTZR0s5XkQAlWMs3qddoT";

async function extractBeeGoodDesignTokens() {
  try {
    console.log("🐝 Extracting BeeGood Design Tokens...");
    console.log("=====================================\n");

    const response = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}`, {
      headers: { "X-Figma-Token": FIGMA_TOKEN },
    });

    if (!response.ok) {
      throw new Error(`Figma API error: ${response.status}`);
    }

    const data = await response.json();

    // Organize design tokens
    const designTokens = {
      colors: {
        primary: {},
        secondary: {},
        neutral: {},
        semantic: {},
        palette: {},
      },
      typography: {
        headings: {},
        body: {},
        other: {},
      },
      effects: {},
    };

    // Process styles
    if (data.styles) {
      Object.entries(data.styles).forEach(([id, style]) => {
        const name = style.name;

        if (style.styleType === "FILL") {
          // Categorize colors
          if (name.toLowerCase().includes("primary")) {
            designTokens.colors.primary[name] = id;
          } else if (name.toLowerCase().includes("secondary")) {
            designTokens.colors.secondary[name] = id;
          } else if (
            name.toLowerCase().includes("neutral") ||
            name.toLowerCase().includes("grey") ||
            name.toLowerCase().includes("gray")
          ) {
            designTokens.colors.neutral[name] = id;
          } else if (
            name.toLowerCase().includes("error") ||
            name.toLowerCase().includes("success") ||
            name.toLowerCase().includes("info")
          ) {
            designTokens.colors.semantic[name] = id;
          } else if (name.includes("/")) {
            // Color palette with variants (like yellow/500, darkblue/300)
            const [colorFamily, variant] = name.split("/");
            if (!designTokens.colors.palette[colorFamily]) {
              designTokens.colors.palette[colorFamily] = {};
            }
            designTokens.colors.palette[colorFamily][variant] = id;
          } else {
            designTokens.colors.palette[name] = id;
          }
        } else if (style.styleType === "TEXT") {
          // Categorize typography
          if (
            name.toLowerCase().includes("heading") ||
            name.toLowerCase().includes("h1") ||
            name.toLowerCase().includes("h2") ||
            name.toLowerCase().includes("h3") ||
            name.toLowerCase().includes("h4") ||
            name.toLowerCase().includes("h5")
          ) {
            designTokens.typography.headings[name] = id;
          } else if (name.toLowerCase().includes("body")) {
            designTokens.typography.body[name] = id;
          } else {
            designTokens.typography.other[name] = id;
          }
        } else if (style.styleType === "EFFECT") {
          designTokens.effects[name] = id;
        }
      });
    }

    // Display results
    console.log("🌈 COLOR TOKENS:");
    console.log("================");

    if (Object.keys(designTokens.colors.primary).length > 0) {
      console.log("\n🎯 Primary Colors:");
      Object.keys(designTokens.colors.primary).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.colors.secondary).length > 0) {
      console.log("\n🎨 Secondary Colors:");
      Object.keys(designTokens.colors.secondary).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.colors.semantic).length > 0) {
      console.log("\n⚡ Semantic Colors:");
      Object.keys(designTokens.colors.semantic).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.colors.palette).length > 0) {
      console.log("\n🎨 Color Palette:");
      Object.entries(designTokens.colors.palette).forEach(
        ([family, variants]) => {
          if (typeof variants === "object" && variants !== null) {
            console.log(`  ${family}:`);
            Object.keys(variants).forEach((variant) => {
              console.log(`    • ${family}/${variant}`);
            });
          } else {
            console.log(`  • ${family}`);
          }
        }
      );
    }

    console.log("\n📝 TYPOGRAPHY TOKENS:");
    console.log("=====================");

    if (Object.keys(designTokens.typography.headings).length > 0) {
      console.log("\n📰 Headings:");
      Object.keys(designTokens.typography.headings).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.typography.body).length > 0) {
      console.log("\n📄 Body Text:");
      Object.keys(designTokens.typography.body).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.typography.other).length > 0) {
      console.log("\n🔤 Other Typography:");
      Object.keys(designTokens.typography.other).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    if (Object.keys(designTokens.effects).length > 0) {
      console.log("\n✨ EFFECTS:");
      console.log("===========");
      Object.keys(designTokens.effects).forEach((name) => {
        console.log(`  • ${name}`);
      });
    }

    // Generate CSS variables
    console.log("\n🔧 GENERATED CSS VARIABLES:");
    console.log("============================");
    console.log(":root {");

    // Primary colors
    Object.keys(designTokens.colors.primary).forEach((name) => {
      const cssVar = name.toLowerCase().replace(/[^a-z0-9]/g, "-");
      console.log(`  --bee-${cssVar}: /* ${name} */;`);
    });

    // Color palette
    Object.entries(designTokens.colors.palette).forEach(
      ([family, variants]) => {
        if (typeof variants === "object" && variants !== null) {
          Object.keys(variants).forEach((variant) => {
            console.log(
              `  --bee-${family.toLowerCase()}-${variant}: /* ${family}/${variant} */;`
            );
          });
        } else {
          const cssVar = family.toLowerCase().replace(/[^a-z0-9]/g, "-");
          console.log(`  --bee-${cssVar}: /* ${family} */;`);
        }
      }
    );

    console.log("}");

    // Summary
    const totalColors =
      Object.keys(designTokens.colors.primary).length +
      Object.keys(designTokens.colors.secondary).length +
      Object.keys(designTokens.colors.neutral).length +
      Object.keys(designTokens.colors.semantic).length +
      Object.keys(designTokens.colors.palette).length;

    const totalTypography =
      Object.keys(designTokens.typography.headings).length +
      Object.keys(designTokens.typography.body).length +
      Object.keys(designTokens.typography.other).length;

    console.log(`\n📊 SUMMARY:`);
    console.log(`   🎨 ${totalColors} color tokens`);
    console.log(`   📝 ${totalTypography} typography tokens`);
    console.log(
      `   ✨ ${Object.keys(designTokens.effects).length} effect tokens`
    );
    console.log(
      `\n🎉 Your BeeGood design system is extensive and well-organized!`
    );
  } catch (error) {
    console.error("❌ Error extracting design tokens:", error.message);
  }
}

extractBeeGoodDesignTokens();
