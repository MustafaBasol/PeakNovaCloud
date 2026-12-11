export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs' && process.env.NODE_ENV === 'production') {
    const { assertProductionSecrets } = await import('./libs/secrets.js')
    assertProductionSecrets()
  }
}
