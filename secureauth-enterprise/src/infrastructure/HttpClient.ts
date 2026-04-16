/**
 * Infrastructure layer for external communication.
 * Wraps fetch or axios to provide a consistent interface.
 */

export const HttpClient = {
    async post<T>(url: string, body: any): Promise<T> {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erro na requisição');
        }

        return response.json();
    },

    async get<T>(url: string, token?: string): Promise<T> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(url, {
            method: 'GET',
            headers,
        });

        if (!response.ok) {
            throw new Error('Erro ao buscar dados');
        }

        return response.json();
    }
};
