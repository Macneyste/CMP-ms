const { buildAuthUser, hashToken } = require('../utils/authTokens');

describe('auth token helpers', () => {
  it('hashes tokens deterministically', () => {
    expect(hashToken('refresh-token')).toBe(hashToken('refresh-token'));
    expect(hashToken('refresh-token')).not.toBe(hashToken('different-token'));
  });

  it('builds a safe auth user payload', () => {
    const payload = buildAuthUser({
      _id: 'user_123',
      name: { first: 'Amina', last: 'Farah' },
      fullName: 'Amina Farah',
      email: 'amina@example.com',
      role: 'seller',
      avatar: { url: 'https://example.com/avatar.jpg' },
      phone: { number: '+1-202-555-0191', verified: true },
      bio: 'Luxury dealer',
      verification: { email: true, identity: true, status: 'verified' },
      sellerInfo: { dealerName: 'Velora Select' },
      stats: { listingsCount: 12 },
      preferences: { currency: 'USD' },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-02T00:00:00.000Z'),
      profileCompleteness: () => 80
    });

    expect(payload).toEqual(
      expect.objectContaining({
        id: 'user_123',
        email: 'amina@example.com',
        role: 'seller',
        profileCompleteness: 80
      })
    );
    expect(payload.password).toBeUndefined();
  });
});
