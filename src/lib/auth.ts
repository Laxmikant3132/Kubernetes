import { supabase } from './supabase';
import { User, LoginCredentials, SignupCredentials } from '../types/auth';

export const supabaseAuth = {
  signIn: async (credentials: LoginCredentials): Promise<User> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (error) throw error;
    
    if (!data.user) throw new Error('No user data returned');

    return {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || data.user.user_metadata?.full_name,
      user_metadata: data.user.user_metadata,
    };
  },

  signUp: async (credentials: SignupCredentials): Promise<User> => {
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          name: credentials.name,
          full_name: credentials.name,
        },
      },
    });

    if (error) throw error;
    
    if (!data.user) throw new Error('No user data returned');

    return {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || data.user.user_metadata?.full_name,
      user_metadata: data.user.user_metadata,
    };
  },

  signOut: async (): Promise<void> => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getCurrentUser: async (): Promise<User | null> => {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) return null;
    if (!session?.user) return null;

    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.user_metadata?.name || session.user.user_metadata?.full_name,
      user_metadata: session.user.user_metadata,
    };
  },

  onAuthStateChange: (callback: (user: User | null) => void) => {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const user: User = {
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.name || session.user.user_metadata?.full_name,
          user_metadata: session.user.user_metadata,
        };
        callback(user);
      } else {
        callback(null);
      }
    });
  }
};
