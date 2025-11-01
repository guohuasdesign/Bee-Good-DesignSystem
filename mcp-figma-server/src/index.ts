#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import fetch from "node-fetch";

// Figma API configuration
const FIGMA_API_BASE = "https://api.figma.com/v1";

class FigmaMCPServer {
  private server: Server;
  private figmaToken: string | undefined;

  constructor() {
    this.server = new Server(
      {
        name: "figma-mcp-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.figmaToken = process.env.FIGMA_ACCESS_TOKEN;
    this.setupToolHandlers();
  }

  private setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: "get_figma_file",
            description: "Get Figma file information and nodes",
            inputSchema: {
              type: "object",
              properties: {
                fileKey: {
                  type: "string",
                  description: "Figma file key from the URL",
                },
                nodeId: {
                  type: "string",
                  description: "Specific node ID to fetch (optional)",
                },
              },
              required: ["fileKey"],
            },
          },
          {
            name: "extract_design_tokens",
            description:
              "Extract design tokens (colors, typography, spacing) from Figma file",
            inputSchema: {
              type: "object",
              properties: {
                fileKey: {
                  type: "string",
                  description: "Figma file key from the URL",
                },
              },
              required: ["fileKey"],
            },
          },
          {
            name: "generate_component_code",
            description: "Generate React component code from Figma component",
            inputSchema: {
              type: "object",
              properties: {
                fileKey: {
                  type: "string",
                  description: "Figma file key from the URL",
                },
                nodeId: {
                  type: "string",
                  description: "Component node ID",
                },
                componentName: {
                  type: "string",
                  description: "Name for the React component",
                },
              },
              required: ["fileKey", "nodeId", "componentName"],
            },
          },
        ] as Tool[],
      };
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      if (!this.figmaToken) {
        throw new Error("FIGMA_ACCESS_TOKEN environment variable is required");
      }

      switch (name) {
        case "get_figma_file":
          return await this.getFigmaFile(args.fileKey, args.nodeId);

        case "extract_design_tokens":
          return await this.extractDesignTokens(args.fileKey);

        case "generate_component_code":
          return await this.generateComponentCode(
            args.fileKey,
            args.nodeId,
            args.componentName
          );

        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    });
  }

  private async getFigmaFile(fileKey: string, nodeId?: string) {
    const url = nodeId
      ? `${FIGMA_API_BASE}/files/${fileKey}/nodes?ids=${nodeId}`
      : `${FIGMA_API_BASE}/files/${fileKey}`;

    const response = await fetch(url, {
      headers: {
        "X-Figma-Token": this.figmaToken!,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Figma API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    return {
      content: [
        {
          type: "text",
          text: `Figma file data:\n${JSON.stringify(data, null, 2)}`,
        },
      ],
    };
  }

  private async extractDesignTokens(fileKey: string) {
    // Get file data
    const response = await fetch(`${FIGMA_API_BASE}/files/${fileKey}`, {
      headers: {
        "X-Figma-Token": this.figmaToken!,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Figma API error: ${response.status} ${response.statusText}`
      );
    }

    const data = (await response.json()) as any;

    // Extract design tokens from styles
    const tokens = {
      colors: {},
      typography: {},
      spacing: {},
      borderRadius: {},
      shadows: {},
    };

    // Process styles if available
    if (data.styles) {
      for (const [styleId, style] of Object.entries(data.styles)) {
        const styleData = style as any;

        switch (styleData.styleType) {
          case "FILL":
            tokens.colors[styleData.name] =
              this.extractColorFromStyle(styleData);
            break;
          case "TEXT":
            tokens.typography[styleData.name] =
              this.extractTypographyFromStyle(styleData);
            break;
          case "EFFECT":
            tokens.shadows[styleData.name] =
              this.extractShadowFromStyle(styleData);
            break;
        }
      }
    }

    return {
      content: [
        {
          type: "text",
          text: `Design Tokens extracted from Figma:\n${JSON.stringify(
            tokens,
            null,
            2
          )}`,
        },
      ],
    };
  }

  private async generateComponentCode(
    fileKey: string,
    nodeId: string,
    componentName: string
  ) {
    // Get specific node data
    const response = await fetch(
      `${FIGMA_API_BASE}/files/${fileKey}/nodes?ids=${nodeId}`,
      {
        headers: {
          "X-Figma-Token": this.figmaToken!,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Figma API error: ${response.status} ${response.statusText}`
      );
    }

    const data = (await response.json()) as any;
    const node = data.nodes[nodeId]?.document;

    if (!node) {
      throw new Error(`Node ${nodeId} not found`);
    }

    // Generate React component based on node structure
    const componentCode = this.generateReactComponent(node, componentName);

    return {
      content: [
        {
          type: "text",
          text: `Generated React component:\n\n${componentCode}`,
        },
      ],
    };
  }

  private extractColorFromStyle(style: any): string {
    // Extract color value from Figma style
    // This is a simplified version - you'd need to handle various color formats
    return "#000000"; // Placeholder
  }

  private extractTypographyFromStyle(style: any): object {
    // Extract typography properties
    return {
      fontSize: "16px",
      fontWeight: "400",
      lineHeight: "1.5",
    };
  }

  private extractShadowFromStyle(style: any): string {
    // Extract shadow properties
    return "0 2px 4px rgba(0,0,0,0.1)";
  }

  private generateReactComponent(node: any, componentName: string): string {
    // This is a simplified component generator
    // In a real implementation, you'd analyze the node structure and generate appropriate JSX

    return `import React from 'react';
import './${componentName}.css';

export interface ${componentName}Props {
  children?: React.ReactNode;
}

export function ${componentName}({ children }: ${componentName}Props) {
  return (
    <div className="${componentName.toLowerCase()}">
      {children}
    </div>
  );
}

export default ${componentName};`;
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Figma MCP server running on stdio");
  }
}

const server = new FigmaMCPServer();
server.run().catch(console.error);
