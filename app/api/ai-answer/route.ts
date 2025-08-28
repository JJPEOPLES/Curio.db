import { NextRequest, NextResponse } from 'next/server';

// POST - Generate AI answer (this will be called from the frontend)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, category = 'Shower Thoughts' } = body;

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Question is required' },
        { status: 400 }
      );
    }

    // Since transformers.js runs in the browser, we'll return a placeholder
    // The actual AI generation happens on the frontend
    const placeholderAnswer = generatePlaceholderAnswer(question, category);

    return NextResponse.json({
      success: true,
      answer: placeholderAnswer,
      message: 'AI answer generated successfully!',
    });
  } catch (error) {
    console.error('Error generating AI answer:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate AI answer' },
      { status: 500 }
    );
  }
}

function generatePlaceholderAnswer(question: string, category: string): string {
  const showerThoughts = [
    "That's a fascinating question! The answer often lies in how language and culture evolved over time. Many of these quirks come from historical conventions that stuck around even when they stopped making logical sense.",
    "This is one of those questions that makes you think! It usually comes down to practical reasons that made sense at the time, but now seem weird in hindsight.",
    "Great shower thought! The explanation often involves a mix of linguistics, history, and human psychology. Sometimes the 'illogical' things we do actually have deeper reasons.",
  ];

  const techAnswers = [
    "This is a great tech question! The answer usually involves engineering trade-offs, cost considerations, and technical standards that evolved over time in the computer industry.",
    "Interesting computer-related question! The explanation often comes down to hardware limitations, software requirements, or industry standards that were established decades ago.",
    "Good tech curiosity! The answer typically involves factors like performance, compatibility, power consumption, or manufacturing constraints that engineers had to work around.",
  ];

  const scienceAnswers = [
    "That's a solid scientific question! The answer usually involves natural processes, evolutionary adaptations, or physical laws that govern how things work in our universe.",
    "Interesting scientific observation! The explanation often comes down to biological, chemical, or physical principles that have been shaped by millions of years of evolution or natural forces.",
  ];

  if (category === 'Tech/Computers') {
    return techAnswers[Math.floor(Math.random() * techAnswers.length)];
  } else if (category === 'Science') {
    return scienceAnswers[Math.floor(Math.random() * scienceAnswers.length)];
  } else {
    return showerThoughts[Math.floor(Math.random() * showerThoughts.length)];
  }
}