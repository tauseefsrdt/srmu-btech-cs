const envBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/engineering'

// Normalize basePath to always have a leading slash and no trailing slash (or empty string if root)
export const basePath = envBasePath === '/' ? '' : (envBasePath.startsWith('/') ? envBasePath.replace(/\/+$/, '') : `/${envBasePath.replace(/\/+$/, '')}`)

export function assetPath(path: string): string {
  if (!path) return ''
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${basePath}${cleanPath}`
}
