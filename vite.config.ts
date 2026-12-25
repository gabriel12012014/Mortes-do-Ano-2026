import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const PRODUCTION_BASE_URL = 'https://s3.glbimg.com/v1/AUTH_a6ffa1815e2a466c92e4f50645c1a372/g1/2026/retrospectiva-mortes-2026-teste/'

export default defineConfig(({ command }) => ({
    plugins: [react()],
    base: command === 'build' ? PRODUCTION_BASE_URL : '/',
}))
