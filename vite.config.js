import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages project site.
// If deploying to https://<username>.github.io/<repo-name>/ keep this as '/<repo-name>/'
// If deploying to https://<username>.github.io/ (user/org root site) set this to '/'
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
