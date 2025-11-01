#!/bin/bash

echo "🔍 Testing Claude Desktop MCP Connection to Figma..."
echo ""

# Check if the MCP server file exists
MCP_SERVER_PATH="/Users/huaguo/MyFirstDirectory/frontend/Figma/Bee-Good-DesignSystem/mcp-figma-server/dist/index.js"

if [ -f "$MCP_SERVER_PATH" ]; then
    echo "✅ MCP Server file exists: $MCP_SERVER_PATH"
else
    echo "❌ MCP Server file NOT found: $MCP_SERVER_PATH"
    exit 1
fi

# Check if Claude Desktop config exists
CLAUDE_CONFIG_PATH="$HOME/Library/Application Support/Claude/claude_desktop_config.json"

if [ -f "$CLAUDE_CONFIG_PATH" ]; then
    echo "✅ Claude Desktop config exists"
    echo "📄 Config content:"
    cat "$CLAUDE_CONFIG_PATH"
    echo ""
else
    echo "❌ Claude Desktop config NOT found"
    exit 1
fi

# Check if Figma token is set (without revealing it)
if grep -q "your_figma_token_here" "$CLAUDE_CONFIG_PATH"; then
    echo "⚠️  FIGMA_ACCESS_TOKEN is still set to placeholder"
    echo "🔧 You need to replace 'your_figma_token_here' with your actual Figma token"
    echo "💡 Get your token at: https://www.figma.com/settings"
else
    echo "✅ FIGMA_ACCESS_TOKEN appears to be set"
fi

echo ""
echo "📋 Next steps:"
echo "1. Get your Figma Personal Access Token from https://www.figma.com/settings"
echo "2. Replace 'your_figma_token_here' in the config with your actual token"
echo "3. Restart Claude Desktop"
echo "4. You should then see 'figma' tools available in Claude"
