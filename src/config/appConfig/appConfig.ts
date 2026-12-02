import { runtimeSetting } from 'vite-runtime-config';

/**
 * Describes the application config, read from the runtime settings and normalised.
 */
export type AppConfig = {
  /**
   * The application's display name, shown as the home screen's heading.
   */
  appName: string;

  /**
   * The base URL of the API the application requests data from, without a trailing slash.
   */
  apiUrl: string;
};

/**
 * Reads a required runtime setting, with surrounding whitespace removed.
 *
 * @param name - The setting's name, such as `appName`.
 * @returns The trimmed value.
 * @throws {@link Error}
 * Thrown when the setting is missing, or set to only whitespace, naming the setting.
 */
const readTrimmedSetting = (name: string): string => {
  const value = runtimeSetting(name).trim();

  if (value === '') {
    throw new Error(
      `${name} isn't configured: /config.js sets it to only whitespace.`
    );
  }

  return value;
};

/**
 * Reads the application config from the runtime settings that `config.js` sets.
 *
 * @remarks
 * Settings are declared in `vite.config.ts`, and checked by the dev server and by the container
 * when it starts. Values are trimmed, so a setting of only whitespace counts as missing. Trailing
 * slashes are removed from the API URL, so request paths can always start with `/`.
 *
 * @returns The application config.
 * @throws {@link Error}
 * Thrown when a required setting is missing or set to only whitespace, naming the setting.
 */
export const readAppConfig = (): AppConfig => ({
  appName: readTrimmedSetting('appName'),
  apiUrl: readTrimmedSetting('apiUrl').replace(/\/+$/, ''),
});

/**
 * The application config, read once when the application starts.
 *
 * @remarks
 * Importing this module throws if a setting is missing, so a misconfigured deployment fails at
 * startup with a clear message rather than later with an undefined value.
 */
const appConfig = readAppConfig();

export default appConfig;
