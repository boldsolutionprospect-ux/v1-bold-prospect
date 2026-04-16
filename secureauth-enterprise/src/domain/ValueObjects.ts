/**
 * Value Objects represent descriptive aspects of the domain with no conceptual identity.
 * They are immutable.
 */

export class Email {
    public readonly value: string;

    constructor(value: string) {
        const cleanedValue = value.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedValue)) {
            throw new Error('E-mail inválido.');
        }
        this.value = cleanedValue;
    }
}

export class Password {
    public readonly value: string;

    constructor(value: string) {
        if (value.length < 8) {
            throw new Error('A senha deve ter no mínimo 8 caracteres.');
        }
        this.value = value;
    }
}

export class OTPCode {
    public readonly value: string;

    constructor(value: string) {
        if (!/^\d{6}$/.test(value)) {
            throw new Error('O código 2FA deve ter 6 dígitos.');
        }
        this.value = value;
    }
}
