import { supabase } from './SupabaseClient';
import { Email, Password } from '../domain/ValueObjects';
import { User } from '../domain/Entities';

export const AuthRepository = {
    async signIn(email: Email, password: Password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email.value,
            password: password.value,
        });

        if (error) throw new Error(error.message);
        return data;
    },

    async signUp(email: Email, password: Password, fullName?: string, phone?: string) {
        const { data, error } = await supabase.auth.signUp({
            email: email.value,
            password: password.value,
            options: {
                data: {
                    full_name: fullName,
                    phone: phone,
                },
            },
        });

        if (error) throw new Error(error.message);
        return data;
    },

    async signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin,
            },
        });

        if (error) throw new Error(error.message);
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    },

    async getCurrentUser(): Promise<User | null> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;
        return this.mapToDomainUser(user);
    },

    onAuthStateChange(callback: (user: User | null) => void) {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                callback(this.mapToDomainUser(session.user));
            } else {
                callback(null);
            }
        });
        return subscription;
    },

    mapToDomainUser(supabaseUser: any): User {
        return new User({
            id: supabaseUser.id,
            email: supabaseUser.email || '',
            role: supabaseUser.user_metadata?.role || 'user',
            name: supabaseUser.user_metadata?.full_name,
            phone: supabaseUser.user_metadata?.phone,
        });
    }
};
