/**
 * Service responsible for JWT token management and persistence.
 */

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresAt: number;
}

export const TokenService = {
    save(tokens: AuthTokens) {
        localStorage.setItem('auth_tokens', JSON.stringify(tokens));
    },

    get(): AuthTokens | null {
        const data = localStorage.getItem('auth_tokens');
        return data ? JSON.parse(data) : null;
    },

    clear() {
        localStorage.removeItem('auth_tokens');
    },

    generateMockTokens(user: { id: string; role: string }): AuthTokens {
        // In a real app, these would be real JWTs from the server
        return {
            accessToken: `mock_access_token_${user.id}_${Date.now()}`,
            refreshToken: `mock_refresh_token_${user.id}_${Date.now()}`,
            expiresAt: Date.now() + 15 * 60 * 1000 // 15 minutes
        };
    },

    isExpired(tokens: AuthTokens): boolean {
        return Date.now() > tokens.expiresAt;
    }
};
