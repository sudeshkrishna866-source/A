import { config } from 'dotenv';
config();

import '@/ai/flows/predict-future-spending.ts';
import '@/ai/flows/categorize-manually-added-expenses.ts';
import '@/ai/flows/categorize-expenses.ts';