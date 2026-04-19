import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { homeCurrency, destCurrency, budget, categories } = await req.json();
    const prompt = `You are a financial analyst specializing in travel economics and purchasing power parity. Analyze purchasing power for a traveler.

Details:
- Home Currency: ${homeCurrency}
- Destination Currency: ${destCurrency}
- Daily Budget: ${budget} ${homeCurrency}
- Categories of Interest: ${categories || 'All major categories'}

Please provide:
1. Estimated exchange rate for ${homeCurrency} to ${destCurrency}
2. Your daily budget converted to local currency
3. Purchasing Power Parity (PPP) analysis — what your money actually buys
4. Category breakdown: Estimated costs for groceries, local transport, restaurants, entertainment, accommodation per day in local currency
5. Comparison: Is ${destCurrency} cheaper or more expensive than ${homeCurrency} overall?
6. Cost-of-living index vs your home country
7. Budget tier guide: What a ${budget} ${homeCurrency}/day budget gets you in ${destCurrency}
8. Money-saving tips specific to ${destCurrency}

Format with tables, bullet points, and a clear verdict.`;

    const { default: OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
