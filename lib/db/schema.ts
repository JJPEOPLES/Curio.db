import { pgTable, serial, text, timestamp, integer, boolean, varchar } from 'drizzle-orm/pg-core';

// Questions table - the heart of shower thoughts 🚿
export const questions = pgTable('questions', {
  id: serial('id').primaryKey(),
  question: text('question').notNull(),
  category: varchar('category', { length: 50 }).default('Shower Thoughts'),
  askerName: varchar('asker_name', { length: 100 }).default('Anonymous'),
  upvotes: integer('upvotes').default(0),
  downvotes: integer('downvotes').default(0),
  isAnswered: boolean('is_answered').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Answers table - AI + community wisdom 🤖👥
export const answers = pgTable('answers', {
  id: serial('id').primaryKey(),
  questionId: integer('question_id').references(() => questions.id),
  answer: text('answer').notNull(),
  answerType: varchar('answer_type', { length: 20 }).notNull(), // 'ai' or 'community'
  authorName: varchar('author_name', { length: 100 }).default('Anonymous'),
  upvotes: integer('upvotes').default(0),
  downvotes: integer('downvotes').default(0),
  isVerified: boolean('is_verified').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Computer components table - for the tech nerds 💻
export const components = pgTable('components', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(), // CPU, GPU, RAM, etc.
  brand: varchar('brand', { length: 100 }),
  model: varchar('model', { length: 200 }),
  description: text('description'),
  specs: text('specs'), // JSON string of specifications
  price: varchar('price', { length: 50 }),
  releaseDate: varchar('release_date', { length: 50 }),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

// Votes table - track who voted on what 🗳️
export const votes = pgTable('votes', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 100 }).notNull(), // IP or session ID for now
  targetType: varchar('target_type', { length: 20 }).notNull(), // 'question' or 'answer'
  targetId: integer('target_id').notNull(),
  voteType: varchar('vote_type', { length: 10 }).notNull(), // 'up' or 'down'
  createdAt: timestamp('created_at').defaultNow(),
});

export type Question = typeof questions.$inferSelect;
export type NewQuestion = typeof questions.$inferInsert;
export type Answer = typeof answers.$inferSelect;
export type NewAnswer = typeof answers.$inferInsert;
export type Component = typeof components.$inferSelect;
export type NewComponent = typeof components.$inferInsert;
export type Vote = typeof votes.$inferSelect;
export type NewVote = typeof votes.$inferInsert;