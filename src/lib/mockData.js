// Initialize demo users and data
export const initializeMockData = () => {
  const existingUsers = localStorage.getItem('2master_users');
  
  if (!existingUsers) {
    const demoUsers = [
      {
        id: '1',
        name: 'Demo Student',
        email: 'student@demo.com',
        password: 'demo123',
        role: 'student',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoStudent',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Demo Instructor',
        email: 'instructor@demo.com',
        password: 'demo123',
        role: 'instructor',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoInstructor',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Demo Admin',
        email: 'admin@demo.com',
        password: 'demo123',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoAdmin',
        createdAt: new Date().toISOString()
      }
    ];

    localStorage.setItem('2master_users', JSON.stringify(demoUsers));
  }

  const existingSessions = localStorage.getItem('2master_sessions');
  
  if (!existingSessions) {
    const demoSessions = [
      {
        id: '1',
        userId: '1',
        type: 'speaking',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        overall_score: 72,
        cefr_band: 'B1',
        pronunciation_score: 70,
        fluency_score: 74,
        grammar_score: 75,
        vocabulary_score: 71,
        coherence_score: 73
      },
      {
        id: '2',
        userId: '1',
        type: 'speaking',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        overall_score: 78,
        cefr_band: 'B2',
        pronunciation_score: 75,
        fluency_score: 80,
        grammar_score: 82,
        vocabulary_score: 76,
        coherence_score: 79
      }
    ];

    localStorage.setItem('2master_sessions', JSON.stringify(demoSessions));
  }
};