import { setRuntimeSettings } from 'vite-runtime-config';

import { readAppConfig } from './appConfig';

/**
 * A complete set of valid runtime settings, for tests to extend or override.
 */
const validSettings = {
  appName: 'Runtime App',
  apiUrl: 'https://api.example.com/v1',
};

describe('readAppConfig', () => {
  afterEach(() => {
    setRuntimeSettings({
      appName: 'React + Vite',
      apiUrl: 'http://localhost:3000/api',
    });
  });

  it('should map the runtime settings to the application config', () => {
    setRuntimeSettings(validSettings);

    expect(readAppConfig()).toEqual({
      appName: 'Runtime App',
      apiUrl: 'https://api.example.com/v1',
    });
  });

  it('should remove trailing slashes from the API URL', () => {
    setRuntimeSettings({
      ...validSettings,
      apiUrl: 'https://api.example.com/v1//',
    });

    expect(readAppConfig().apiUrl).toBe('https://api.example.com/v1');
  });

  it('should trim surrounding whitespace from values', () => {
    setRuntimeSettings({
      appName: '  Spaced App  ',
      apiUrl: 'https://api.example.com/v1/ ',
    });

    expect(readAppConfig()).toEqual({
      appName: 'Spaced App',
      apiUrl: 'https://api.example.com/v1',
    });
  });

  it('should throw an error naming a setting of only whitespace', () => {
    setRuntimeSettings({ ...validSettings, appName: '   ' });

    expect(() => readAppConfig()).toThrow(/appName/);
  });

  it('should throw an error naming a missing setting', () => {
    setRuntimeSettings({ apiUrl: validSettings.apiUrl });

    expect(() => readAppConfig()).toThrow(/appName/);
  });
});
