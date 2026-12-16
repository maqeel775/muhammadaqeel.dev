import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { cpSync, existsSync } from 'node:fs'

// cv/ and CNAME live at the repo root and are linked by plain URLs,
// so they are copied into dist/ as they are. Fonts and the favicon are
// picked up by Vite itself because the CSS and index.html reference them.
const copyStatic = {
  name: 'copy-static-files',
  closeBundle() {
    cpSync('cv', 'dist/cv', { recursive: true })
    if (existsSync('CNAME')) cpSync('CNAME', 'dist/CNAME')
  }
}

export default defineConfig({
  plugins: [vue(), copyStatic],
  publicDir: 'public'
})
