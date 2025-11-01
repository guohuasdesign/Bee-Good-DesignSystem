#!/usr/bin/env node

// Simple script to test Figma API connection and extract design tokens
// Usage: FIGMA_ACCESS_TOKEN=your_token node test-figma.js

import fetch from "node-fetch";

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = "iOTZR0s5XkQAlWMs3qddoT"; // Your BeeGood file
const NODE_ID = "3274-1532"; // Your button node

if (!FIGMA_TOKEN) {
  console.error("Please set FIGMA_ACCESS_TOKEN environment variable");
  process.exit(1);
}

async function testFigmaConnection() {
  try {
    console.log("🔍 Testing Figma API connection...");

    // Test basic file access
    const fileResponse = await fetch(
      `https://api.figma.com/v1/files/${FILE_KEY}`,
      {
        headers: { "X-Figma-Token": FIGMA_TOKEN },
      }
    );

    if (!fileResponse.ok) {
      throw new Error(
        `Figma API error: ${fileResponse.status} ${fileResponse.statusText}`
      );
    }

    const fileData = await fileResponse.json();
    console.log("✅ Successfully connected to Figma!");
    console.log(`📄 File: ${fileData.name}`);
    console.log(`📅 Last modified: ${fileData.lastModified}`);

    // Test node access
    console.log(`\\n🎯 Fetching specific node: ${NODE_ID}...`);
    const nodeResponse = await fetch(
      `https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${NODE_ID}`,
      {
        headers: { "X-Figma-Token": FIGMA_TOKEN },
      }
    );

    if (nodeResponse.ok) {
      const nodeData = await nodeResponse.json();
      const node = nodeData.nodes[NODE_ID];
      if (node) {
        console.log("✅ Node found!");
        console.log(`📦 Node type: ${node.document.type}`);
        console.log(`🏷️  Node name: ${node.document.name}`);

        // Extract basic styling info
        if (node.document.fills && node.document.fills.length > 0) {
          console.log(
            "🎨 Colors found:",
            node.document.fills.map((fill) => {
              if (fill.color) {
                const { r, g, b } = fill.color;
                return `rgb(${Math.round(r * 255)}, ${Math.round(
                  g * 255
                )}, ${Math.round(b * 255)})`;
              }
              return "Unknown color";
            })
          );
        }
      } else {
        console.log("⚠️  Node not found with that ID");
      }
    } else {
      console.log("⚠️  Could not fetch node data");
    }

    // Extract design tokens from styles
    console.log("\\n🎨 Extracting design tokens...");
    if (fileData.styles) {
      const styles = Object.entries(fileData.styles);
      console.log(`Found ${styles.length} styles:`);

      styles.forEach(([id, style]) => {
        console.log(`- ${style.name} (${style.styleType})`);
      });
    } else {
      console.log("No styles found in this file");
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

testFigmaConnection();
