import type { DataSourceSettings } from '@grafana/data';
import type { DataSourceOptions, DataSourceSecureJsonData } from './types';

export type Settings = DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>;

/**
 * Data source settings with every required field set, for tests. Only used by tests and not
 * exported from the package.
 */
export const makeSettings = (
  jsonData: DataSourceOptions,
  overrides: Partial<Omit<Settings, 'jsonData'>> = {}
): Settings => ({
  id: 1,
  uid: 'test',
  orgId: 1,
  name: 'test',
  typeLogoUrl: '',
  type: 'test',
  typeName: 'test',
  access: 'proxy',
  url: '',
  user: '',
  database: '',
  basicAuth: false,
  basicAuthUser: '',
  isDefault: false,
  readOnly: false,
  withCredentials: false,
  secureJsonFields: {},
  secureJsonData: {},
  ...overrides,
  jsonData,
});
