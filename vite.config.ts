import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

// Strips Figma Make's version-pinned import specifiers so standard Node resolution works.
// e.g. "@radix-ui/react-slot@1.1.2" → "@radix-ui/react-slot"
//      "class-variance-authority@0.7.1" → "class-variance-authority"
function stripVersionSpecifiersPlugin(): Plugin {
  const versionSuffix = /@\d+\.\d+\.\d+([^/]*)$/
  return {
    name: 'strip-version-specifiers',
    enforce: 'pre',
    async resolveId(id, importer, options) {
      if (!versionSuffix.test(id)) return null
      const stripped = id.replace(versionSuffix, '')
      return this.resolve(stripped, importer, { ...options, skipSelf: true })
    },
  }
}

// Resolves Figma Make's figma:asset/* imports to empty strings so that
// ImageWithFallback can gracefully show its placeholder instead of crashing.
function figmaAssetPlugin(): Plugin {
  return {
    name: 'figma-asset',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return '\0figma-asset:' + id
      }
    },
    load(id) {
      if (id.startsWith('\0figma-asset:')) {
        return 'export default ""'
      }
    },
  }
}

export default defineConfig({
  plugins: [
    stripVersionSpecifiersPlugin(),
    react(),
    tailwindcss(),
    figmaAssetPlugin(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src/app', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
