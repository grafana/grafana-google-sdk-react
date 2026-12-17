import { type DataSourceJsonData } from '@grafana/data';

export const GoogleAuthType = {
  JWT: 'jwt',
  GCE: 'gce',
  WIF: 'workloadIdentityFederation',
  ForwardOAuthIdentity: 'forwardOAuthIdentity',
} as const;

export interface DataSourceOptions extends DataSourceJsonData {
  authenticationType: string;
  tokenUri?: string;
  clientEmail?: string;
  defaultProject?: string;
  privateKeyPath?: string;
  serviceAccountToImpersonate?: string;
  usingImpersonation?: boolean;
  workloadIdentityPoolProvider?: string;
  wifServiceAccountEmail?: string;
  /**
   * Which identity Workload Identity Federation federates. `user` (the default when unset) forwards the
   * signed-in user's token; `application` federates an identity provider application with the OAuth2
   * client credentials grant, so it works without a user session.
   */
  wifIdentityMode?: WIFIdentityMode;
  /** OAuth2 token endpoint of the identity provider. Application identity mode only. */
  wifIdpTokenUrl?: string;
  /** Client ID of the identity provider application. Application identity mode only. */
  wifIdpClientId?: string;
  /** Scopes requested from the identity provider. Application identity mode only. */
  wifIdpScopes?: string[];
  oauthPassThru?: boolean;
}

export const WIFIdentityModes = {
  User: 'user',
  Application: 'application',
} as const;

export type WIFIdentityMode = (typeof WIFIdentityModes)[keyof typeof WIFIdentityModes];

/**
 * `authenticationType` value accepted as an alias for Workload Identity Federation with
 * `wifIdentityMode: 'application'`.
 */
export const WIF_APPLICATION_AUTH_TYPE = 'workloadIdentityFederationApp';

export interface DataSourceSecureJsonData {
  privateKey?: string;
  /** Client secret of the identity provider application. Application identity mode only. */
  wifIdpClientSecret?: string;
}
