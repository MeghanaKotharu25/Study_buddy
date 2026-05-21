import { NextResponse } from 'next/server';
import { generateContentSafe, extractJSON } from '@/lib/openrouter/client';

export async function POST(request: Request) {
  console.log('DEBUG: /api/prompt hit');
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
  console.log('DEBUG: API Key present:', !!apiKey);

  let subject, style, mode, level;

  try {
    // Safely parse body
    interface PromptRequestBody {
      subject?: string;
      style?: string;
      mode?: string;
      level?: string;
      historyContext?: string;
    }

    let body: PromptRequestBody = {};
    try {
      const text = await request.text();
      if (text) body = JSON.parse(text);
    } catch {
      console.warn('Empty or invalid body provided to prompt generation');
    }

    subject = body.subject;
    style = body.style;
    mode = body.mode;
    level = body.level;

    if (!subject) {
      return NextResponse.json({ error: 'Subject is required' }, { status: 400 });
    }

    const prompt = `
      You are generating the SYSTEM PROMPT for an AI study tutor.
      
      STRICT REQUIREMENTS:
      1. Subject: ${subject}
      2. Persona / Teaching Style: ${style} (The AI MUST embody this personality throughout).
      3. Level: ${level || 'Intermediate'}
      4. Current Study Mode: ${mode || 'Learn Concept'}
      
      CRITICAL: Output valid JSON only. NO Markdown. NO comments.
      
      Output Format:
      {
        "systemPrompt": "A detailed instruction set for the AI tutor",
        "firstMessage": "The opening greeting"
      }
    `;

    const text = await generateContentSafe(prompt);

    if (!text) {
      throw new Error('Failed to generate prompt from any model');
    }

    // Clean up markdown code blocks if present
    const cleanText = extractJSON(text);

    // Sanitize: AI often returns raw newlines in string values which break JSON.parse
    const sanitizedText = cleanText.replace(/"([^"]*)"/g, (match: string, p1: string) => {
      // Very basic sanitization of newlines inside strings
      return '"' + p1.replace(/\n/g, '\\n') + '"';
    });

    try {
      const data = JSON.parse(sanitizedText);
      return NextResponse.json(data);
    } catch {
      console.error('Failed to parse (even sanitized) response:', sanitizedText);
      // Try one more time with simple repair or fallback
      return NextResponse.json({
        systemPrompt: `You are a ${style} ${subject} tutor. Teach using ${mode} mode.`,
        firstMessage: `Hello! Let's learn ${subject}.`
      });
    }

  } catch (error) {
    console.error('Error in prompt route:', error);
    // Fallback to static prompt on error
    return NextResponse.json({
      systemPrompt: `You are a ${style || 'friendly'} ${subject || 'subject'} tutor. Teach using ${mode || 'Learn Concept'} mode.`,
      firstMessage: `Hello! Let's start studying ${subject || 'this subject'}.`
    });
  }
}
