const { getUserMock, verifyTokenMock } = vi.hoisted(() => ({
  getUserMock: vi.fn(),
  verifyTokenMock: vi.fn(),
}));

vi.mock('@clerk/backend', () => ({
  createClerkClient: () => ({ users: { getUser: getUserMock } }),
  verifyToken: verifyTokenMock,
}));

import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  beforeEach(() => {
    getUserMock.mockReset();
    verifyTokenMock.mockReset();
  });

  it('uses the primary email address string when building the user context', async () => {
    verifyTokenMock.mockResolvedValue({ payload: { sub: 'user_123' } });
    getUserMock.mockResolvedValue({
      emailAddresses: [
        { id: 'email_123', emailAddress: 'person@example.com' },
      ],
      primaryEmailAddressId: 'email_123',
      firstName: null,
      lastName: null,
      username: null,
    });

    const service = new AuthService();

    await expect(service.verifyAndBuildContext('token')).resolves.toEqual({
      clerkUserId: 'user_123',
      email: 'person@example.com',
      name: 'person@example.com',
      role: 'user',
    });
  });
});
