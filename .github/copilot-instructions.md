<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Notion MCP Server Instructions

This is a Model Context Protocol (MCP) server project that connects to Notion API.

## Key Information:
- This project implements an MCP server for Notion integration
- Uses TypeScript and the official MCP SDK
- Integrates with Notion API using @notionhq/client
- Provides tools for reading/writing Notion pages and databases
- Uses Zod for input validation

## Helpful Links:
- MCP Documentation: https://modelcontextprotocol.io/llms-full.txt
- MCP SDK Examples: https://github.com/modelcontextprotocol/create-python-server
- Notion API Documentation: https://developers.notion.com/

## Development Guidelines:
- Follow MCP protocol specifications
- Use proper error handling for API calls
- Validate inputs using Zod schemas
- Keep the server lightweight and focused on Notion operations
- Use proper TypeScript types for better code quality
