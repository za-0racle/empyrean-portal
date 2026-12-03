import { resolve } from 'path'
import { defineConfig } from 'vite'
import { publicPrerender } from './scripts/prerender-plugin.js'

export default defineConfig({
  plugins: [publicPrerender()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        signup: resolve(__dirname, 'signup.html'),
        'tutor-application': resolve(__dirname, 'tutor-application.html'),
        catalog: resolve(__dirname, 'catalog.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        admin: resolve(__dirname, 'admin.html'),
        instructor: resolve(__dirname, 'instructor.html'),
        'courses': resolve(__dirname, 'courses.html'),
        'about': resolve(__dirname, 'about.html'),
        'services': resolve(__dirname, 'services.html'),
        'learning-centre': resolve(__dirname, 'learning-centre.html'),
        'educators': resolve(__dirname, 'educators.html'),
        'admissions': resolve(__dirname, 'admissions.html'),
        'contact': resolve(__dirname, 'contact.html'),
        'faq': resolve(__dirname, 'faq.html'),
        'privacy': resolve(__dirname, 'privacy.html'),
        'terms': resolve(__dirname, 'terms.html'),

      },
    },
  },
})