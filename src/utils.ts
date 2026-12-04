import type { DataSourceSettings } from '@grafana/data';
import {
  type DataSourceOptions,
  type DataSourceSecureJsonData,
  GoogleAuthType,
  WIF_APPLICATION_AUTH_TYPE,
  WIFIdentityModes,
} from './types';

/**
 * Ensures that the `options` object contains a default `authenticationType` in its `jsonData` property.
 *
 * If `options.jsonData.authenticationType` is not set, this function returns a new options object
 * with `authenticationType` set to `GoogleAuthType.JWT`. Otherwise, it returns the original options object.
 *
 * This is a pure function that doesn't cause side effects.
 */
export const getOptionsWithDefaults = (options: DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>) => {
  if (!options.jsonData.authenticationType) {
    return {
      ...options,
      jsonData: { ...options.jsonData, authenticationType: GoogleAuthType.JWT },
    };
  }

  return options;
};

/**
 * Whether the settings select Workload Identity Federation with an application identity
 * (OAuth2 client credentials) rather than the signed-in user. Also true for the
 * `workloadIdentityFederationApp` authenticationType alias.
 */
export const isWIFApplicationIdentity = (
  jsonData: Pick<Partial<DataSourceOptions>, 'authenticationType' | 'wifIdentityMode'>
): boolean =>
  jsonData.authenticationType === WIF_APPLICATION_AUTH_TYPE ||
  (jsonData.authenticationType === GoogleAuthType.WIF && jsonData.wifIdentityMode === WIFIdentityModes.Application);
