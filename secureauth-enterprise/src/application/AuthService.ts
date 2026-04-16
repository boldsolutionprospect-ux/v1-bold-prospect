import { EventBus } from '../domain/EventBus';
import { Email, Password, OTPCode } from '../domain/ValueObjects';
import { AuthRepository } from '../infrastructure/AuthRepository';
import { supabase } from '../infrastructure/SupabaseClient';

/**
 * Application Service that coordinates authentication use cases.
 * Implements Strategy/Factory patterns conceptually.
 */
export const AuthService = {
    async login(email: Email, password: Password): Promise<void> {
        try {
            // Real authentication with Supabase
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.value,
                password: password.value,
            });
            
            if (error) {
                if (error.message.includes('Email not confirmed')) {
                    throw new Error('Por favor, confirme seu e-mail antes de entrar.');
                }
                throw new Error(error.message);
            }

            if (data.user) {
                // Alerta: Armazenamos temporariamente o ID do usuário para a simulação de 2FA
                // Em um ambiente real de produção, o 2FA seria gerenciado pelo próprio Supabase.
                EventBus.emit('auth:2fa_required', { email: email.value });
            }
        } catch (error: any) {
            throw new Error(error.message);
        }
    },

    async register(email: Email, password: Password, fullName: string, phone: string): Promise<void> {
        try {
            const { error } = await supabase.auth.signUp({
                email: email.value,
                password: password.value,
                options: {
                    data: {
                        full_name: fullName,
                        phone: phone,
                        role: 'user'
                    },
                },
            });

            if (error) throw new Error(error.message);
            
            // Informamos o sucesso, mas avisamos sobre a confirmação de e-mail se necessário
            console.log('Registro realizado com sucesso. Verifique seu e-mail se a confirmação estiver ativa.');
        } catch (error: any) {
            throw new Error(error.message);
        }
    },

    async verify2FA(code: OTPCode): Promise<void> {
        // Simulação de validação de código
        return new Promise((resolve, reject) => {
            setTimeout(async () => {
                // Ao "validar" o código, recuperamos o usuário real logado no banco
                const user = await AuthRepository.getCurrentUser();
                
                if (user) {
                    EventBus.emit('auth:success', { user });
                    resolve();
                } else {
                    reject(new Error('Falha ao validar sessão. Tente logar novamente.'));
                }
            }, 1000);
        });
    },

    async handleGoogleOAuth() {
        try {
            await AuthRepository.signInWithGoogle();
        } catch (error: any) {
            console.error('Google OAuth Error:', error.message);
        }
    },

    async logout() {
        try {
            await AuthRepository.signOut();
            EventBus.emit('auth:logout');
        } catch (error: any) {
            console.error('Logout Error:', error.message);
        }
    },

    onAuthStateChange(callback: (user: any) => void) {
        return AuthRepository.onAuthStateChange(callback);
    },

    async getCurrentUser() {
        try {
            const user = await AuthRepository.getCurrentUser();
            return user;
        } catch {
            return null;
        }
    }
};
