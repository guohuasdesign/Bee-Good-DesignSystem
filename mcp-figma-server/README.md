# Figma MCP Server Setup Guide

## 🔗 Connect MCP to Figma

This MCP server allows you to connect AI assistants (like Claude) directly to your Figma designs.

### 📋 Prerequisites

1. **Figma Access Token**

   - Go to [Figma Settings > Personal Access Tokens](https://www.figma.com/settings)
   - Create a new token
   - Copy the token

2. **Extract Figma File Key**
   From your Figma URL: `https://www.figma.com/design/iOTZR0s5XkQAlWMs3qddoT/BeeGood-ECommerce-UI-Project_Hua?node-id=3274-1532`

   The file key is: `iOTZR0s5XkQAlWMs3qddoT`

### 🚀 Setup Instructions

1. **Set Environment Variable**

   ```bash
   export FIGMA_ACCESS_TOKEN="your_figma_token_here"
   ```

2. **Build and Run the Server**

   ```bash
   cd mcp-figma-server
   npm run build
   npm start
   ```

3. **Configure Claude Desktop (if using)**
   Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:
   ```json
   {
     "mcpServers": {
       "figma": {
         "command": "node",
         "args": ["/path/to/your/mcp-figma-server/dist/index.js"],
         "env": {
           "FIGMA_ACCESS_TOKEN": "your_figma_token_here"
         }
       }
     }
   }
   ```

### 🛠️ Available Tools

Once connected, you can use these MCP tools:

#### 1. `get_figma_file`

```
Get Figma file information and specific nodes
- fileKey: iOTZR0s5XkQAlWMs3qddoT
- nodeId: 3274-1532 (optional)
```

#### 2. `extract_design_tokens`

```
Extract colors, typography, spacing from your BeeGood design
- fileKey: iOTZR0s5XkQAlWMs3qddoT
```

#### 3. `generate_component_code`

```
Generate React components from Figma components
- fileKey: iOTZR0s5XkQAlWMs3qddoT
- nodeId: 3274-1532
- componentName: BeeGoodButton
```

### 🎯 Example Usage

Once set up, you can ask Claude:

> "Use the extract_design_tokens tool to get all colors from my BeeGood Figma design and update my CSS variables"

> "Generate a React component for the button in node 3274-1532 from my BeeGood Figma file"

### 🐝 BeeGood Specific Setup

For your specific file:

- **File Key**: `iOTZR0s5XkQAlWMs3qddoT`
- **Node ID**: `3274-1532` (your button component)

The MCP server will be able to:

1. Extract your exact brand colors
2. Get typography specifications
3. Generate component code that matches your designs
4. Keep your Storybook in sync with Figma

### 🔧 Troubleshooting

- **Token Issues**: Make sure your Figma token has access to the file
- **Node IDs**: Right-click on Figma elements → "Copy link" to get node IDs
- **Permissions**: Ensure the token has read access to your BeeGood project
