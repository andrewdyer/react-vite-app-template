import * as matchers from '@testing-library/jest-dom/matchers';
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { setRuntimeSettings } from 'vite-runtime-config';
import { afterAll, afterEach, beforeAll, expect, vi } from 'vitest';

import { server } from '@/mocks/server';

expect.extend(matchers);

// Stands in for /config.js, which tests have no page to load, before the app's modules read it.
setRuntimeSettings({
  appName: 'React + Vite',
  apiUrl: 'http://localhost:3000/api',
});

beforeAll(() => {
  server.listen({ onUnhandledFrame: 'error' });
});

afterEach(() => {
  cleanup();

  vi.clearAllMocks();
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
