// In-memory data fallback store for seamless offline/dev operation
const inMemoryStore = {
  users: [],
  departments: [],
  courses: [],
  syllabi: [],
  topics: [],
  questions: [],
  pyqs: [],
  resources: [],
  mockTests: [],
  quizAttempts: [],
  answerEvaluations: [],
  studyPlans: [],
  aiConversations: [],
  pdfDocuments: [],
  notifications: []
};

module.exports = { inMemoryStore };
