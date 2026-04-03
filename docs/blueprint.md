# **App Name**: AstroBio-Explorer

## Core Features:

- Secure User Authentication: Implement Firebase Authentication to manage user access with distinct 'Scientist', 'Manager', and 'Mission Architect' roles.
- NASA Data Ingestion: Utilize Firebase Cloud Functions to process uploaded PDF/text files and employ an LLM tool (e.g., Gemini) to extract and categorize bioscience entities (e.g., 'Radiation Type', 'Biological Sample'). Entities and their relationships are stored in Firestore.
- Knowledge Graph Builder: Automatically construct a comprehensive knowledge graph by processing the extracted entities and their relationships stored in Firestore, forming nodes and edges.
- Interactive Graph Visualization: Display the built knowledge graph with interactive nodes and edges using a React-Force-Graph or Cytoscape.js component, mapping data directly from Firestore.
- Semantic Search Interface: Integrate Firebase Extensions for Vector Search to enable powerful semantic querying across the 608+ NASA publications, allowing users to find relevant content beyond keyword matches.
- AI-Powered Summarization Panel: Provide a side-drawer UI with an LLM tool to generate a concise 'one-sentence summary' and 'key findings' bullet list for any selected knowledge graph node or research paper.
- Role-Based Data Views: Present specialized dashboards and information views tailored for 'Scientist' (detailed data), 'Manager' (high-level summaries), and 'Mission Architect' (risk-focused) user roles.

## Style Guidelines:

- The application adopts a dark color scheme, inspired by a futuristic 'Mission Control' aesthetic to ensure clear readability and minimize eye strain during prolonged use.
- Primary interactive elements and highlights are in a vibrant electric blue (#518CFF), conveying technological sophistication and energy against the dark background.
- The background color is a deep, subtle bluish-grey (#141C24), providing a foundational dark canvas that echoes the primary hue without being overpowering.
- Accent colors for critical notifications, distinct interactive states, or focused data points are a bright, clear cyan (#75DBED), providing strong visual contrast and a high-tech feel.
- Headlines and prominent text will use the 'Space Grotesk' sans-serif font, chosen for its techy, scientific, and futuristic appeal that aligns with the 'Mission Control' theme.
- Body text and detailed information will utilize the 'Inter' sans-serif font, selected for its modern, highly legible, and objective characteristics, ensuring clarity in data presentation.
- Use a clean, geometric, and primarily outline-based icon set to complement the futuristic 'Mission Control' aesthetic and enhance intuitive navigation.
- Employ a modular and data-dense layout, utilizing Tailwind CSS and shadcn/ui components to create a sophisticated, highly organized interface suitable for various data visualizations and panels.
- Incorporate subtle and smooth transitions for state changes, data loading, and interactive graph manipulations to enhance user experience without causing distraction.