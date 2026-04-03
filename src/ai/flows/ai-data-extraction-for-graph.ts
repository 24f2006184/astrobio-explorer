'use server';
/**
 * @fileOverview This file defines a Genkit flow for extracting bioscience entities and their relationships from NASA documents.
 * It is used to populate a knowledge graph.
 *
 * - extractGraphData - The main function to call for data extraction.
 * - AiDataExtractionForGraphInput - The input type for the extraction.
 * - AiDataExtractionForGraphOutput - The output type for the extraction, representing entities and relationships.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AiDataExtractionForGraphInputSchema = z.object({
  documentContent: z.string().describe('The full text content of the NASA bioscience document.'),
});
export type AiDataExtractionForGraphInput = z.infer<typeof AiDataExtractionForGraphInputSchema>;

// Output Schema
const EntitySchema = z.object({
  id: z.string().describe('Unique identifier for the entity.'),
  type: z.enum([
    'Radiation Type',
    'Biological Sample',
    'Experiment Result',
    'Gene',
    'Protein',
    'Experiment',
    'Finding',
    'Condition',
    'Drug',
    'Organism',
    'Location',
    'Time Period',
    'Methodology',
    'Measurement',
    'Hypothesis',
    'Publication' // Added for the context of papers/documents
  ]).describe('The type of the bioscience entity.'),
  name: z.string().describe('The name or identifier of the entity.'),
  description: z.string().optional().describe('A brief description or context of the entity.'),
});

const RelationshipSchema = z.object({
  sourceId: z.string().describe('The ID of the source entity.'),
  targetId: z.string().describe('The ID of the target entity.'),
  type: z.enum([
    'AFFECTS',
    'OBSERVED_IN',
    'MEASURES',
    'CAUSES',
    'RESULTED_IN',
    'INVOLVES',
    'ASSOCIATED_WITH',
    'STUDIED_IN',
    'COMPOSED_OF',
    'HAS_PROPERTY',
    'INTERACTS_WITH',
    'EXPOSES_TO',
    'PERFORMS',
    'IS_A',
    'LOCATED_AT',
    'DURING',
    'USES_METHOD',
    'HAS_VALUE',
    'DESCRIBES' // For Publication to describe other entities
  ]).describe('The type of relationship between the source and target entities.'),
  description: z.string().optional().describe('A brief explanation of the relationship.'),
});

const AiDataExtractionForGraphOutputSchema = z.object({
  entities: z.array(EntitySchema).describe('A list of extracted bioscience entities.'),
  relationships: z.array(RelationshipSchema).describe('A list of extracted relationships between entities.'),
});
export type AiDataExtractionForGraphOutput = z.infer<typeof AiDataExtractionForGraphOutputSchema>;

// Wrapper function for the flow
export async function extractGraphData(
  input: AiDataExtractionForGraphInput
): Promise<AiDataExtractionForGraphOutput> {
  return aiDataExtractionForGraphFlow(input);
}

// Prompt definition
const aiDataExtractionPrompt = ai.definePrompt({
  name: 'aiDataExtractionPrompt',
  input: { schema: AiDataExtractionForGraphInputSchema },
  output: { schema: AiDataExtractionForGraphOutputSchema },
  prompt: `You are an expert in bioscience and knowledge graph construction. Your task is to analyze the provided NASA bioscience document and extract key entities and their relationships to form a knowledge graph.\n\nIdentify entities from the document and categorize them into the following types:\n- 'Radiation Type': e.g., "Gamma Rays", "Cosmic Radiation"\n- 'Biological Sample': e.g., "Human blood", "Mouse tissue", "Microbial culture"\n- 'Experiment Result': e.g., "Increased DNA damage", "Gene expression alteration", "Decreased cell viability"\n- 'Gene': e.g., "TP53", "BRCA1"\n- 'Protein': e.g., "P53 protein", "Myosin"\n- 'Experiment': e.g., "ISS microgravity study", "Radiation exposure trial"\n- 'Finding': e.g., "Correlation between microgravity and bone loss", "Elevated oxidative stress"\n- 'Condition': e.g., "Microgravity", "Hypoxia", "High-dose radiation"\n- 'Drug': e.g., "Aspirin", "Melatonin"\n- 'Organism': e.g., "Homo sapiens", "Mus musculus", "Escherichia coli"\n- 'Location': e.g., "International Space Station (ISS)", "Mars analog habitat"\n- 'Time Period': e.g., "12-month mission", "Acute exposure"\n- 'Methodology': e.g., "RNA sequencing", "Mass spectrometry", "Immunofluorescence"\n- 'Measurement': e.g., "Dose (Gy)", "Gene expression level", "Cell count"\n- 'Hypothesis': e.g., "Space radiation causes neurological damage"\n- 'Publication': e.g., "NASA Technical Paper 123", "Journal of Space Biology"\n\nFor each entity, provide a unique 'id', its 'type', its 'name' (as found in the text), and an optional brief 'description'. Ensure 'id' fields are short, unique identifiers (e.g., "rad-1", "sample-a").\n\nIdentify relationships between these extracted entities and categorize them into the following types:\n- 'AFFECTS': Entity A affects Entity B (e.g., 'Radiation' AFFECTS 'Biological Sample')\n- 'OBSERVED_IN': Entity A was observed in Entity B (e.g., 'Gene expression alteration' OBSERVED_IN 'Mouse tissue')\n- 'MEASURES': Entity A measures Entity B (e.g., 'RNA sequencing' MEASURES 'Gene expression')\n- 'CAUSES': Entity A causes Entity B (e.g., 'High-dose radiation' CAUSES 'DNA damage')\n- 'RESULTED_IN': Experiment A resulted in Experiment Result B (e.g., 'ISS microgravity study' RESULTED_IN 'Bone loss')\n- 'INVOLVES': Entity A involves Entity B (e.g., 'Experiment' INVOLVES 'Organism')\n- 'ASSOCIATED_WITH': Entity A is associated with Entity B (e.g., 'Gene' ASSOCIATED_WITH 'Disease')\n- 'STUDIED_IN': Entity A was studied in Entity B (e.g., 'Biological Sample' STUDIED_IN 'Experiment')\n- 'COMPOSED_OF': Entity A is composed of Entity B (e.g., 'Tissue' COMPOSED_OF 'Cells')\n- 'HAS_PROPERTY': Entity A has property Entity B (e.g., 'Sample' HAS_PROPERTY 'Temperature')\n- 'INTERACTS_WITH': Entity A interacts with Entity B (e.g., 'Protein' INTERACTS_WITH 'Drug')\n- 'EXPOSES_TO': Experiment A exposes sample to Condition B (e.g., 'Radiation exposure trial' EXPOSES_TO 'Gamma Rays')\n- 'PERFORMS': Experiment A performs Methodology B (e.g., 'Experiment' PERFORMS 'RNA sequencing')\n- 'IS_A': Entity A is a type of Entity B (e.g., 'Gamma Rays' IS_A 'Radiation Type')\n- 'LOCATED_AT': Entity A is located at Entity B (e.g., 'Biological Sample' LOCATED_AT 'ISS')\n- 'DURING': Event A happened during Time Period B (e.g., 'Experiment' DURING '12-month mission')\n- 'USES_METHOD': Research A uses Method B (e.g., 'Study' USES_METHOD 'Microscopy')\n- 'HAS_VALUE': Measurement A has Value B (e.g., 'Gene expression level' HAS_VALUE 'High')\n- 'DESCRIBES': Publication A describes Entity B (e.g., 'NASA Technical Paper 123' DESCRIBES 'ISS microgravity study')\n\nFor each relationship, provide the 'sourceId', 'targetId' (referencing the 'id' of the entities), the 'type' of relationship, and an optional brief 'description'.\n\nEnsure that all 'id' fields for entities are unique strings, and 'sourceId'/'targetId' fields correctly reference these unique entity IDs. Do not create duplicate entities or relationships. If an entity or relationship is mentioned multiple times, include it only once.\n\nOutput the extracted data in a JSON object with two top-level keys: 'entities' and 'relationships'.\n\nDocument:\n{{{documentContent}}}`,
});

// Flow definition
const aiDataExtractionForGraphFlow = ai.defineFlow(
  {
    name: 'aiDataExtractionForGraphFlow',
    inputSchema: AiDataExtractionForGraphInputSchema,
    outputSchema: AiDataExtractionForGraphOutputSchema,
  },
  async (input) => {
    const { output } = await aiDataExtractionPrompt(input);
    return output!;
  }
);