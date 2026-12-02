import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
    include: [
      'src/**/*.test.ts',
      'src/**/*.test.tsx',
      'functions/**/*.test.ts',
      'scripts/**/*.test.ts',
      'packages/**/*.test.ts',
      'canaries/**/*.test.ts',
      'workers/**/*.test.ts'
    ]
  }
});
