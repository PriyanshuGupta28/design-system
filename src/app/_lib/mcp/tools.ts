/**
 * What each MCP tool is called and does. Kept apart from `server.ts` so the
 * `/docs/mcp` page can list the tools without bundling the MCP SDK.
 */
export const MCP_TOOLS = {
  search: {
    title: "Search components and blueprints",
    description:
      'Find components and ready-made blueprints by what they do or what they are called elsewhere, e.g. "modal", "date range picker", "file upload", "password input". Pass only a category to browse its blueprints.',
  },
  list_components: {
    title: "List components",
    description: "Every component by group with one line on what it does, and the blueprint categories with their sizes.",
  },
  get_component: {
    title: "Get a component",
    description:
      "How to use one component: examples, anatomy, variants, accessibility, the props of every part, and how to install it. Read this before using a component.",
  },
  get_blueprint: {
    title: "Get a blueprint",
    description:
      "The code of one ready-made example, how to install it, and what to change before it fits a project. Find ids with search.",
  },
  get_tokens: {
    title: "Get design tokens",
    description:
      "The utility classes the tokens provide (colours, radius, shadow, motion…). Pass a file for its CSS with the values in light and dark.",
  },
  get_guide: {
    title: "Get a guide",
    description:
      'How to work with the library. "setup": first install in a project. "composition": triggers, forms, links, adapting blueprints. "theming": brand colour, radius, dark mode. "overview": workflow and rules.',
  },
} as const;
