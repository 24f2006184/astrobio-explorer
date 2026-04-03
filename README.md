# AstroBio-Explorer | NASA Bioscience Intelligence

AstroBio-Explorer is a mission-critical intelligence platform designed to parse, visualize, and analyze NASA bioscience research documents. By leveraging advanced Natural Language Processing (NLP) and interactive Knowledge Graphs, it helps scientists and mission architects navigate complex biological data from space missions.

## 🚀 Overview

The platform acts as a "Mission Control" for research data, transforming unstructured scientific publications into a structured, navigable neural map of entities and relationships.

## ✨ Key Features

### 1. Intelligence Workspace (Scientist View)
- **Neural Map Visualization**: An interactive 2D force-directed graph showing connections between Radiation Types, Biological Samples, Experiments, and Findings.
- **Live NLP Ingestion**: A specialized pipeline where users can paste raw research text and watch as the AI (Gemini) extracts entities and relationships in real-time.
- **Semantic Search**: Search through the extracted catalog with confidence-matched results.

### 2. Operational Intelligence (Manager View)
- **Ingestion Pipeline Progress**: Real-time tracking of paper processing trends.
- **Entity Distribution**: Analytics on the volume of different knowledge categories (Genetics vs. Microgravity).
- **Executive Summaries**: High-level overviews of the latest ingested publications.

### 3. Mission Safety (Mission Architect View)
- **Safety Scorecards**: Real-time risk assessments for mission-critical factors like GCR Exposure and Bone Health.
- **Mitigation Strategies**: AI-suggested biological countermeasures based on graph findings.
- **Live Telemetry Simulation**: Simulated monitoring of ISS radiation levels and biological module status.

## 🧠 AI & NLP Engine

The application uses **Firebase Genkit** and **Google Gemini 1.5 Flash** to power its core intelligence:
- **Entity & Relationship Extraction**: Uses complex schemas to identify bioscience entities and their semantic links (e.g., *AFFECTS*, *CAUSES*, *OBSERVED_IN*).
- **Abstractive Summarization**: Automatically generates one-sentence insights and bulleted key findings for every node in the graph.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **AI/GenAI**: [Genkit](https://firebase.google.com/docs/genkit) + Google Gemini
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [ShadCN UI](https://ui.shadcn.com/)
- **Graph Visualization**: `react-force-graph-2d`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)

## 📂 Project Structure

- `src/ai/flows/`: Genkit NLP flow definitions for data extraction and summarization.
- `src/components/dashboard/`: Role-specific view components (Scientist, Manager, Architect).
- `src/components/graph/`: Interactive Force Graph and AI Summary drawer components.
- `src/lib/mock-data.ts`: Initial knowledge graph bootstrap data.

## 🚦 Getting Started

1. **Environment Variables**:
   Ensure you have a `.env` file with your Google AI API key:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

2. **Installation**:
   ```bash
   npm install
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

---
*Disclaimer: This is a prototype platform designed for NASA bioscience data exploration.*