import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:3157',
    launchOptions: { executablePath: process.env.CHROME_PATH }
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3157',
    url: 'http://127.0.0.1:3157'
  }
})
