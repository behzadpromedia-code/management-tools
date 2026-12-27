// Honest Supabase-ready Auth Service adapter.
// NEVER simulates fake login or stores passwords locally.

export function createAuthService(config = {}) {
  const configured = Boolean(config.projectUrl && config.publishableKey);

  function notConfigured() {
    return {
      ok: false,
      reason: 'supabase-not-configured',
      message: 'Supabase URL and publishable key are not configured.'
    };
  }

  return {
    isConfigured: () => configured,
    mfaSupported: () => configured,
    async signUp() { return notConfigured(); },
    async signInWithPassword() { return notConfigured(); },
    async signInWithMagicLink() { return notConfigured(); },
    async resetPassword() { return notConfigured(); },
    async signOut() { return configured ? { ok: true } : notConfigured(); },
    async getSession() { return { ok: false, session: null, reason: configured ? 'no-session' : 'supabase-not-configured' }; },
    async enrollMfa() { return notConfigured(); }
  };
}
