export const errorCopy = {
  CONFIGURATION_ERROR: 'Conturile nu sunt configurate în acest mediu.',
  AUTH_REQUIRED: 'Conectează-te pentru a continua. Activitățile nesincronizate rămân pregătite pentru acest cont.',
  INVALID_OPERATION: 'Activitatea nu poate fi salvată. Verifică datele și încearcă din nou.',
  VALIDATION_ERROR: 'Verifică datele introduse și încearcă din nou.',
  USERNAME_TAKEN: 'Username-ul e deja folosit. Alege altul.',
  SIGNUP_ACCOUNT_UNAVAILABLE: 'Nu am putut crea contul cu această adresă. Încearcă să te conectezi sau să resetezi parola.',
  INVALID_EMAIL: 'Adresa de email nu pare validă. Verific-o și încearcă din nou.',
  WEAK_PASSWORD: 'Parola nu îndeplinește cerințele de securitate. Alege una mai puternică.',
  SIGNUP_DISABLED: 'Crearea conturilor este momentan dezactivată. Încearcă din nou mai târziu.',
  ACCOUNT_EXISTS: 'Există deja un cont cu această adresă. Conectează-te sau resetează parola.',
  SIGNUP_SESSION_MISSING: 'Contul a fost creat, dar nu am reușit să te conectăm automat. Încearcă să te conectezi.',
  LEGAL_CONSENT_REQUIRED: 'Trebuie să accepți Termenii și Politica de confidențialitate pentru a crea contul.',
  PARENT_ACKNOWLEDGEMENT_REQUIRED: 'Pentru intervalul 14–15 ani trebuie să confirmi că un părinte sau tutore știe că îți creezi cont.',
  INVALID_CREDENTIALS: 'Email sau parolă incorectă.',
  RECOVERY_REQUIRED: 'Linkul nu mai este valid sau a expirat.',
  RECOVERY_AUTH_REQUIRED: 'Cere un link de recuperare pentru a schimba parola.',
  RECOVERY_TEMPORARY: 'Nu am putut schimba parola acum. Încearcă din nou.',
  RATE_LIMITED: 'Mai așteaptă puțin înainte de o nouă încercare.',
  SERVER_ERROR: 'Nu am putut salva acum. Mai încearcă puțin mai târziu.',
  ORIGIN_REJECTED: 'Cererea nu poate fi acceptată.',
} as const;
export type AccountErrorCode = keyof typeof errorCopy;
export class AccountError extends Error {
  constructor(public code: AccountErrorCode, public status = 400) { super(errorCopy[code]); }
}
