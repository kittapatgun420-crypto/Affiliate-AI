import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_
  API_KEY,
});

export default async function handler(req
