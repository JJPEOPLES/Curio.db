import { NextRequest, NextResponse } from 'next/server';
import { db, answers, questions } from '@/lib/db';
import { eq } from 'drizzle-orm';

// POST - Add an AI or community answer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      questionId, 
      answer, 
      answerType = 'community', 
      authorName = 'Anonymous' 
    } = body;

    if (!questionId || !answer || answer.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Question ID and answer are required' },
        { status: 400 }
      );
    }

    // Verify question exists
    const [existingQuestion] = await db
      .select()
      .from(questions)
      .where(eq(questions.id, questionId))
      .limit(1);

    if (!existingQuestion) {
      return NextResponse.json(
        { success: false, error: 'Question not found' },
        { status: 404 }
      );
    }

    // Insert the answer
    const [newAnswer] = await db
      .insert(answers)
      .values({
        questionId,
        answer: answer.trim(),
        answerType,
        authorName,
      })
      .returning();

    // Mark question as answered if it's the first answer
    if (!existingQuestion.isAnswered) {
      await db
        .update(questions)
        .set({ isAnswered: true })
        .where(eq(questions.id, questionId));
    }

    return NextResponse.json({
      success: true,
      answer: newAnswer,
      message: 'Answer added successfully!',
    });
  } catch (error) {
    console.error('Error creating answer:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create answer' },
      { status: 500 }
    );
  }
}