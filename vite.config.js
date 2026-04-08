import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue()],
    // Cloudflare Workers serves from /, while GitHub Pages needs the repository path.
    base: process.env.GITHUB_ACTIONS ? '/webminner/' : '/',
    server: {
        port: 5173
    }
})
