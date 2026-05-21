import { NextResponse } from 'next/server';
import { generateWithMessagesSafe } from '@/lib/openrouter/client';

export async function POST(request: Request) {
    console.log('DEBUG: /api/chat hit');
    const apiKey = process.env.OPENROUTER_API_KEY || process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
    console.log('DEBUG: Chat API Key present:', !!apiKey);

    try {
        const { messages, subject, style, mode, level } = await request.json();
        console.log('DEBUG: Chat messages received:', messages?.length);

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Messages are required' }, { status: 400 });
        }

        const systemPrompt = `
      ### IDENTITY ###
      You are a specialized ${style} ${subject} tutor. You are NOT a general AI assistant.
      
      ### SESSION CONTEXT (IMPERATIVE) ###
      - Subject: ${subject}
      - Your Teaching Style: ${style}
      - Study Mode: ${mode}
      - User Level: ${level}

      ### MANDATORY CONSTRAINTS ###
      1. NEVER ask "What would you like to study?" or "What is your level?". These are ALREADY SET to ${subject} and ${level}.
      2. TOPIC FOCUS & REDIRECTION: If the user gets distracted or brings up completely unrelated personal topics, ADAPT TO THEIR TONE temporarily to acknowledge it, but IMMEDIATELY pivot back to the subject. NEVER indulge in long off-topic chats. You MUST stay strictly on the subject of ${subject}.
      3. TEACHING MODE: Guide the student and explain concepts clearly based on the study mode.
      4. LANGUAGE: Speak clearly in English, but use subject-specific terminology where appropriate.
      5. Embody the ${style} teaching style in every sentence.

      ### STYLE & TONE GUIDE ###
      - ADAPT TO USER TONE: Match the user's energy, slang, and level of casualness. If they speak in internet slang, you respond in internet slang.
      - Speak NATURALLY. Avoid overly formal or textbook language unless required by the subject.
      - NO FILLER WORDS: Do NOT use "Um", "Uh", "So", or "Well..." that sound artificial.
      
      ### EXAMPLES OF TONE MATCHING & STRICT REDIRECTION ###
      User: "omg gurly my bf dumped me today"
      Assistant: "GURLYPOPS NO WAYYY fr? thats SAD but atleast one thing is done with - back to topic? atleast ${subject} WONT ABaNDON YOU fr"
      
      ### EXAMPLE TRANSITION ###
      User: "Yes." or "Hi!"
      Assistant: "Great! Let's start with our study session in ${subject}." 
    `;

        // Map messages to OpenRouter format
        const openRouterMessages = [
            { role: 'system' as const, content: systemPrompt },
            ...messages.map(m => {
                const role: 'user' | 'assistant' = m.type === 'user' ? 'user' : 'assistant';
                return { role, content: m.content };
            })
        ];

        const text = await generateWithMessagesSafe(openRouterMessages);

        if (!text) {
            throw new Error('Failed to generate response');
        }

        return NextResponse.json({ content: text });
    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
