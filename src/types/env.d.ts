/**
 * Describes the environment variables Vite exposes to the application through `import.meta.env`.
 *
 * @remarks
 * Deployment settings, such as the API URL, are not built in: they are runtime settings declared
 * in `vite.config.ts` and read with `vite-runtime-config`.
 */
interface ImportMetaEnv {
  /**
   * Whether `pnpm dev` intercepts API requests with the mock handlers in `src/mocks`, set to
   * `enabled` to turn mocking on.
   *
   * @remarks
   * Read only in development builds. When omitted, or set to any other value, requests reach the
   * real API.
   */
  readonly VITE_API_MOCKING?: string;
}
