// Refuses to start production with missing or placeholder admin secrets.
const PLACEHOLDER = /change-?me|changeit|password|passw0rd|secret|admin|example|test|default|12345|qwerty/i

export function weakSecret(name, value, minLength) {
  if (!value || typeof value !== 'string') return `${name} is not set`
  if (value.length < minLength) return `${name} must be at least ${minLength} characters`
  if (PLACEHOLDER.test(value)) return `${name} looks like a placeholder or guessable value`
  return null
}

export function secretProblems(env = process.env) {
  return [
    weakSecret('PASSWORD', env.PASSWORD, 14),
    weakSecret('JWT_SECRET', env.JWT_SECRET, 32),
  ].filter(Boolean)
}

export function assertProductionSecrets(env = process.env) {
  const problems = secretProblems(env)
  if (problems.length) {
    throw new Error(`Refusing to start: ${problems.join('; ')}. Set strong values in .env.production.`)
  }
}
