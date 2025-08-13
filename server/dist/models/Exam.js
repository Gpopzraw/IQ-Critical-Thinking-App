"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQuestionsBySubject = exports.createQuestion = exports.createExamTables = exports.PerformanceMetricsSchema = exports.UserAttemptSchema = exports.SubjectSchema = exports.QuestionSchema = exports.DifficultyLevel = exports.QuestionType = exports.ExamType = void 0;
const zod_1 = require("zod");
const db_1 = __importDefault(require("../lib/db"));
var ExamType;
(function (ExamType) {
    ExamType["WAEC"] = "WAEC";
    ExamType["NECO"] = "NECO";
    ExamType["JAMB"] = "JAMB";
})(ExamType || (exports.ExamType = ExamType = {}));
var QuestionType;
(function (QuestionType) {
    QuestionType["MULTIPLE_CHOICE"] = "MULTIPLE_CHOICE";
    QuestionType["THEORY"] = "THEORY";
    QuestionType["PRACTICAL"] = "PRACTICAL";
})(QuestionType || (exports.QuestionType = QuestionType = {}));
var DifficultyLevel;
(function (DifficultyLevel) {
    DifficultyLevel["BASIC"] = "BASIC";
    DifficultyLevel["INTERMEDIATE"] = "INTERMEDIATE";
    DifficultyLevel["ADVANCED"] = "ADVANCED";
})(DifficultyLevel || (exports.DifficultyLevel = DifficultyLevel = {}));
exports.QuestionSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    examType: zod_1.z.nativeEnum(ExamType),
    subjectId: zod_1.z.string().uuid(),
    questionText: zod_1.z.string().min(10),
    questionType: zod_1.z.nativeEnum(QuestionType),
    options: zod_1.z.array(zod_1.z.string()).optional(),
    correctAnswer: zod_1.z.string(),
    explanation: zod_1.z.string().optional(),
    difficulty: zod_1.z.nativeEnum(DifficultyLevel),
    tags: zod_1.z.array(zod_1.z.string()),
    createdAt: zod_1.z.date(),
    updatedAt: zod_1.z.date()
});
exports.SubjectSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    examTypes: zod_1.z.array(zod_1.z.nativeEnum(ExamType)),
    createdAt: zod_1.z.date(),
    updatedAt: zod_1.z.date()
});
exports.UserAttemptSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    userId: zod_1.z.string().uuid(),
    questionId: zod_1.z.string().uuid(),
    selectedAnswer: zod_1.z.string(),
    isCorrect: zod_1.z.boolean(),
    timeSpent: zod_1.z.number(), // seconds
    createdAt: zod_1.z.date()
});
exports.PerformanceMetricsSchema = zod_1.z.object({
    userId: zod_1.z.string().uuid(),
    subjectId: zod_1.z.string().uuid(),
    examType: zod_1.z.nativeEnum(ExamType),
    totalAttempts: zod_1.z.number(),
    correctAttempts: zod_1.z.number(),
    averageTime: zod_1.z.number(),
    weakAreas: zod_1.z.array(zod_1.z.string()),
    lastAttempted: zod_1.z.date().optional()
});
// Database models
const createExamTables = async () => {
    await db_1.default.query(`
    CREATE TABLE IF NOT EXISTS subjects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      description TEXT,
      exam_types TEXT[] NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
    await db_1.default.query(`
    CREATE TABLE IF NOT EXISTS questions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      exam_type TEXT NOT NULL,
      subject_id UUID REFERENCES subjects(id),
      question_text TEXT NOT NULL,
      question_type TEXT NOT NULL,
      options TEXT[],
      correct_answer TEXT NOT NULL,
      explanation TEXT,
      difficulty TEXT NOT NULL,
      tags TEXT[],
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
    await db_1.default.query(`
    CREATE TABLE IF NOT EXISTS user_attempts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      question_id UUID REFERENCES questions(id),
      selected_answer TEXT NOT NULL,
      is_correct BOOLEAN NOT NULL,
      time_spent INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
    await db_1.default.query(`
    CREATE TABLE IF NOT EXISTS performance_metrics (
      user_id UUID NOT NULL,
      subject_id UUID REFERENCES subjects(id),
      exam_type TEXT NOT NULL,
      total_attempts INTEGER NOT NULL DEFAULT 0,
      correct_attempts INTEGER NOT NULL DEFAULT 0,
      average_time FLOAT NOT NULL DEFAULT 0,
      weak_areas TEXT[],
      last_attempted TIMESTAMPTZ,
      PRIMARY KEY (user_id, subject_id, exam_type)
    );
  `);
};
exports.createExamTables = createExamTables;
// CRUD Operations
const createQuestion = async (data) => {
    // Implementation omitted for brevity
};
exports.createQuestion = createQuestion;
const getQuestionsBySubject = async (subjectId, examType) => {
    // Implementation omitted for brevity  
};
exports.getQuestionsBySubject = getQuestionsBySubject;
//# sourceMappingURL=Exam.js.map