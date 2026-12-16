import type { DataSourceSettings } from '@grafana/data';
import {
  type DataSourceOptions,
  type DataSourceSecureJsonData,
  GoogleAuthType,
  WIF_APPLICATION_AUTH_TYPE,
  WIFIdentityModes,
} from './types';

/**
 * Fills in what the config editor needs to show the saved `jsonData`:
 *
 * - With no `authenticationType`, it sets `GoogleAuthType.JWT`.
 * - With the `workloadIdentityFederationApp` alias, it sets `GoogleAuthType.WIF` with
 *   `wifIdentityMode: 'application'` (and `oauthPassThru: false`), so the editor shows the
 *   application identity settings. Both forms select the same backend behavior.
 *
 * It returns the original options object when nothing needs to change, and a new one otherwise.
 * This is a pure function that doesn't cause side effects.
 */
export const getOptionsWithDefaults = (options: DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>) => {
  if (!options.jsonData.authenticationType) {
    return {
      ...options,
      jsonData: { ...options.jsonData, authenticationType: GoogleAuthType.JWT },
    };
  }

  if (options.jsonData.authenticationType === WIF_APPLICATION_AUTH_TYPE) {
    return {
      ...options,
      jsonData: {
        ...options.jsonData,
        authenticationType: GoogleAuthType.WIF,
        wifIdentityMode: WIFIdentityModes.Application,
        oauthPassThru: false,
      },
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
