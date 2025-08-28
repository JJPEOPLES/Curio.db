import { NextRequest, NextResponse } from 'next/server';
import { db, questions, answers } from '@/lib/db';
import { desc, eq } from 'drizzle-orm';

// GET - Fetch all questions with their AI answers
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '20');

    let query = db
      .select({
        id: questions.id,
        question: questions.question,
        category: questions.category,
        askerName: questions.askerName,
        upvotes: questions.upvotes,
        downvotes: questions.downvotes,
        isAnswered: questions.isAnswered,
        createdAt: questions.createdAt,
      })
      .from(questions)
      .orderBy(desc(questions.createdAt))
      .limit(limit);

    const allQuestions = await query;

    // Get AI answers for each question
    const questionsWithAnswers = await Promise.all(
      allQuestions.map(async (q) => {
        const aiAnswers = await db
          .select()
          .from(answers)
          .where(eq(answers.questionId, q.id))
          .orderBy(desc(answers.upvotes));

        return {
          ...q,
          answers: aiAnswers,
          aiAnswer: aiAnswers.find(a => a.answerType === 'ai')?.answer || null,
          communityAnswers: aiAnswers.filter(a => a.answerType === 'community'),
        };
      })
    );

    return NextResponse.json({
      success: true,
      questions: questionsWithAnswers,
    });
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}

// POST - Create a new question
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, category = 'Shower Thoughts', askerName = 'Anonymous' } = body;

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Question is required' },
        { status: 400 }
      );
    }

    // Insert the question
    const [newQuestion] = await db
      .insert(questions)
      .values({
        question: question.trim(),
        category,
        askerName,
      })
      .returning();

    return NextResponse.json({
      success: true,
      question: newQuestion,
      message: 'Question submitted successfully! AI will generate an answer shortly.',
    });
  } catch (error) {
    console.error('Error creating question:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create question' },
      { status: 500 }
    );
  }
}