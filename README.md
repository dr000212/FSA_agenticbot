# UK Food Safety Intelligence Agent

A portfolio-ready Agentic RAG application that helps users ask questions about UK Food Standards Agency food alerts, recalls, allergens, contamination risks, and high-risk products.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` and set the API Gateway endpoint:

```env
VITE_API_URL=https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/ask
```

3. Start the frontend:

```bash
npm run dev
```

## Architecture

Frontend:
- React + Vite
- Tailwind CSS
- Deployed on Vercel

Backend:
- API Gateway
- AWS Lambda Agentic RAG API
- Amazon Bedrock Titan Embeddings
- Amazon Bedrock Nova Lite
- DynamoDB
- S3 raw data lake
- EventBridge Scheduler

Data Pipeline:
1. EventBridge runs every 12 hours.
2. Producer Lambda fetches FSA Food Alerts API.
3. Raw JSON is stored in S3.
4. Processor Lambda cleans and classifies alerts.
5. Clean records are stored in DynamoDB.
6. DynamoDB Stream triggers Embedder Lambda.
7. Bedrock Titan generates embeddings.
8. Agentic RAG Lambda answers questions using retrieved records.

Agent Flow:
Guardrail Agent -> Intent Agent -> Retrieval Agent -> Answer Agent

## Features

- Ask natural language questions about UK food alerts
- Allergy alert search
- High-risk recall summaries
- Contamination-related alert search
- Supermarket staff briefing generation
- Domain guardrails to prevent unrelated answers
- Relevant FSA alert links

## Vercel Deployment

Use the Vite preset with:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`
