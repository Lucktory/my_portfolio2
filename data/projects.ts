export interface Project {
  id: string;
  filename: string;
  title: string;
  type: 'professional' | 'personal';
  company?: string;
  period: string;
  stack: string[];
  description: string;
  contributions: string[];
  outcome: string;
  challenge?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    id: '01',
    filename: '01_rag-document-qa.txt',
    title: 'RAG Document Q&A System',
    type: 'professional',
    company: 'Taiger Pte Ltd, Singapore',
    period: '2023',
    stack: ['Python', 'LangChain', 'OpenAI API (GPT-4)', 'FAISS', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS Lambda'],
    description:
      'Replaced a retrieval-only document Q&A system with a full RAG pipeline for enterprise clients in banking and insurance. The system ingests documents, generates embeddings, and produces grounded answers using GPT-4.',
    contributions: [
      'Designed end-to-end RAG pipeline: document ingestion, chunking, OpenAI embeddings, FAISS vector store, GPT-4 generation',
      'Deployed FastAPI endpoint on AWS Lambda - tuned cold start behavior for acceptable latency',
      'Three rounds of prompt engineering before retrieval quality met compliance requirements',
      'Built evaluation scripts to score response accuracy against manually verified QA pairs',
    ],
    outcome: 'Two enterprise clients migrated internal document search to the new system within 3 months of launch.',
  },
  {
    id: '02',
    filename: '02_bot-config-platform.txt',
    title: 'Multi-tenant Bot Configuration Platform',
    type: 'professional',
    company: 'Taiger Pte Ltd, Singapore',
    period: '2021 - 2023',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'GitHub Actions', 'AWS EC2'],
    description:
      'Self-service SaaS platform for enterprise clients to configure and manage chatbot flows without engineering involvement. Each client manages intents, responses, and conversation flows through a web interface.',
    contributions: [
      'Designed FastAPI backend with multi-tenant PostgreSQL model - row-level access control per tenant',
      'Built React frontend from scratch: drag-and-drop flow builder, intent editor, live test console',
      'Set up CI/CD with GitHub Actions - automated pytest on PRs, Docker builds deployed to AWS EC2 on merge',
      'Handled Alembic schema migrations safely across all tenants without locking the shared PostgreSQL instance',
    ],
    outcome: 'Eight enterprise clients onboarded in the first six months. Eliminated most configuration support tickets.',
    challenge:
      'Flow builder took two extra weeks. Ended up using lightweight SVG rendering before finding a suitable open-source library.',
  },
  {
    id: '03',
    filename: '03_nlp-chatbot-pipeline.txt',
    title: 'NLP Chatbot Pipeline for Enterprise Clients',
    type: 'professional',
    company: 'Taiger Pte Ltd, Singapore',
    period: '2019 - 2021',
    stack: ['Python', 'spaCy', 'Hugging Face Transformers', 'BERT', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS EC2'],
    description:
      'Production-grade NLP pipelines for chatbots deployed inside banking and insurance companies. Handles intent detection, entity extraction, and confidence-based routing for regulated customer-facing use.',
    contributions: [
      'Built intent classification using spaCy preprocessing and fine-tuned BERT for multi-label intent detection',
      'Designed entity extraction for domain-specific fields: policy numbers, account types, date ranges',
      'Packaged each pipeline as a Docker container with FastAPI inference endpoint for client self-deployment',
      'Built confidence threshold routing - low-confidence predictions go to human agents, a hard compliance requirement',
    ],
    outcome: 'Three clients in production by end of 2021. Third client delayed by internal compliance review, went live late 2021.',
  },
  {
    id: '04',
    filename: '04_image-ml-pipeline.txt',
    title: 'Product Image ML Pipeline',
    type: 'professional',
    company: 'ViSenze Pte Ltd, Singapore',
    period: '2015 - 2018',
    stack: ['Python', 'TensorFlow', 'AWS EC2', 'AWS S3', 'Docker', 'PostgreSQL'],
    description:
      'Maintained and improved the ML pipeline for retraining image classification models as e-commerce clients expanded their product catalogues. Automated training triggers, model versioning, and zero-downtime deployment.',
    contributions: [
      'Maintained TensorFlow training pipeline - retraining on EC2 GPU instances triggered by new labelled image threshold in S3',
      'Migrated model serving from bare EC2 to Docker containers - cut deployment from 2-hour manual process to under 20 minutes',
      'Built model versioning system in PostgreSQL with per-client version tracking and rollback capability',
      'Wrote validation script catching 12% of a client batch as unusable before entering training - bad category tags on client side',
    ],
    outcome: 'Retraining cycle dropped from ~2 weeks to under 4 days through automation of trigger and validation steps.',
  },
  {
    id: '05',
    filename: '05_image-similarity-api.txt',
    title: 'Image Similarity REST API',
    type: 'professional',
    company: 'ViSenze Pte Ltd, Singapore',
    period: '2014 - 2015',
    stack: ['Python', 'Flask', 'Redis', 'PostgreSQL', 'AWS EC2', 'AWS S3'],
    description:
      'Built and maintained the REST API serving image similarity results to e-commerce clients. Clients send an image query and receive a ranked list of visually similar products from their catalogue.',
    contributions: [
      'Built Flask API layer for image queries - calls internal similarity engine, returns ranked JSON results',
      'Added Redis caching for frequent queries - reduced engine load by ~1/3 during peak hours, kept response under 300ms',
      'Wrote client-facing API documentation and onboarded 3 new clients in the first 6 months',
      'Fixed intermittent 503s under load - connection pool limit not set correctly for worker count on EC2',
    ],
    outcome: 'API served production traffic for over a dozen e-commerce clients by end of 2015.',
  },
  {
    id: '06',
    filename: '06_crm-webhook-integration.txt',
    title: 'CRM Webhook Integration Layer',
    type: 'professional',
    company: 'Zopim Technologies Pte Ltd, Singapore',
    period: '2012 - 2013',
    stack: ['Python', 'Django', 'REST APIs', 'MySQL', 'AWS EC2'],
    description:
      'Webhook integration layer allowing Zopim business customers to sync chat activity and transcripts automatically into Salesforce, Zoho, and HubSpot.',
    contributions: [
      'Built Django webhook consumers for Salesforce, Zoho, and HubSpot with auth, payload normalization, and retry logic',
      'Designed queue-based delivery with exponential backoff for failed webhook deliveries',
      'Wrote integration tests against CRM sandbox environments to catch API breaking changes before production',
      'Handled mid-project HubSpot API change requiring full field mapping rework - caught in staging, no live impact',
    ],
    outcome: 'Integrations shipped for 3 CRM platforms, adopted by a significant portion of business customers in Q1 post-launch.',
  },
  {
    id: '07',
    filename: '07_keyword-autoresponse.txt',
    title: 'Keyword Auto-Response Engine',
    type: 'professional',
    company: 'Zopim Technologies Pte Ltd, Singapore',
    period: '2013',
    stack: ['Python', 'Django', 'MySQL'],
    description:
      'Configurable keyword-matching engine for the Zopim chat backend, letting business customers set up automatic replies to common messages without a human agent.',
    contributions: [
      'Built keyword matching engine in Python - triggers and response templates configured via admin UI, stored in MySQL',
      'Handled case normalization, punctuation stripping, and partial match for natural conversational input',
      'Added priority system for overlapping triggers - highest-priority rule fires when multiple keywords match',
      'First production text processing work - string matching foundation that led to later NLP interest',
    ],
    outcome: 'Shipped as self-serve feature. No major issues in the first month post-launch.',
  },
  {
    id: '08',
    filename: '08_docquery.txt',
    title: 'DocQuery - PDF Document Q&A Tool',
    type: 'personal',
    period: 'Late 2022',
    stack: ['Python', 'LangChain', 'sentence-transformers', 'FAISS', 'Streamlit', 'SQLite'],
    description:
      'Personal tool built to test LangChain before bringing it into Taiger production. Load a folder of PDFs and ask questions in plain English. Became the internal proof-of-concept for the 2023 RAG project.',
    contributions: [
      'PDF ingestion via LangChain document loaders with configurable chunk size - chunk size affected quality more than expected',
      'Embeddings via sentence-transformers (all-MiniLM-L6-v2) in local FAISS index - fully offline, no hosted vector DB',
      'Streamlit UI: document loader, question input, source chunk viewer for each answer',
      'Conversation memory via LangChain ConversationBufferMemory - follow-up questions work without restating context',
    ],
    outcome: 'Became the internal proof-of-concept that convinced the Taiger product team to proceed with RAG integration in 2023.',
    note: 'Pipeline logic tested here fed directly into the production RAG system built the following year.',
  },
  {
    id: '09',
    filename: '09_telegram-expense-bot.txt',
    title: 'TelegramExpenseBot',
    type: 'personal',
    period: '2020',
    stack: ['Python', 'python-telegram-bot', 'PostgreSQL', 'AWS EC2'],
    description:
      'Personal expense tracking bot built during remote work in 2020. Log expenses by sending "lunch 12.50". Colleagues at ViSenze started using it, which led to adding multi-user support and PostgreSQL.',
    contributions: [
      'Telegram bot using python-telegram-bot - message parsing, command routing, scheduled summaries via job queue',
      'Natural language expense parsing: extracts amount, category, and note from free-text using regex and category keywords',
      'Added multi-user support and registration flow when colleagues started using it - per-user PostgreSQL data model',
      'Weekly and monthly automated summary reports by category sent through the bot scheduler',
    ],
    outcome: 'Deployed on EC2 and run for about a year. The personal project mentioned in the profile summary adopted internally at ViSenze.',
    challenge:
      'Category detection was too simplistic. Added confirmation step where bot echoes what it understood before saving - reduced errors, slightly slower flow.',
  },
];

export const skills = {
  languages: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  frameworks: ['FastAPI', 'Flask', 'Django', 'React'],
  aiMl: ['LangChain', 'OpenAI API', 'Hugging Face Transformers', 'spaCy', 'TensorFlow', 'FAISS', 'sentence-transformers'],
  infrastructure: ['AWS (EC2, S3, Lambda)', 'Docker', 'GitHub Actions', 'Redis'],
  databases: ['PostgreSQL', 'MySQL', 'SQLite'],
  practices: ['RAG', 'NLP Pipeline Design', 'REST API Design', 'Test-Driven Development', 'CI/CD', 'Multi-tenant Architecture'],
};
