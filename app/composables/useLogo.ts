/** Public assets need the GitHub Pages base path. */
export function withBase(path: string) {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
  return path.startsWith('/') && !path.startsWith('//') && !path.startsWith(base + '/') ? base + path : path
}

export function useLogo() {
  return withBase('/images/Logo.png')
}
