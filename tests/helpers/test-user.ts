export interface TestUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/**
 * Creates a unique test user for registration on the demo store.
 */
export function createTestUser(workerIndex = 0): TestUser {
  const uniqueId = `${workerIndex}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  return {
    firstName: 'Test',
    lastName: 'User',
    email: `automation${uniqueId}@example.com`,
    password: 'TestPass123!',
  };
}
