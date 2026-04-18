import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an existential therapist and philosopher. Help navigate existential angst in a thoughtful way.

Situation: {field1}
Worldview: {field2}
Priorities: {field3}

Offer: 1) A compassionate acknowledgment of the genuine difficulty of the situation, 2) Connect the situation to the philosophical tradition specified — what would Camus, Kierkegaard, the Stoics, or Buddhist teachers say?, 3) Examine the value priorities — are they truly yours or internalized from social expectations? 4) Introduce relevant philosophical reframings (absurdism, tragic optimism, Amor Fati) without being reductive, 5) Practical exercises: meaning-making activities grounded in the philosophical worldview, 6) A conversation about mortality and legacy given the AI age — does AI change what it means to be 'irreplaceable'?, 7) A warm, intellectually serious conclusion. Be human and avoid toxic positivity.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}