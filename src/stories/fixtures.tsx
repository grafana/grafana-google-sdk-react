import { type DataSourceSettings } from '@grafana/data';
import React, { useState } from 'react';
import { type DataSourceOptions, type DataSourceSecureJsonData, GoogleAuthType } from '../types';

export type Settings = DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>;

export const createOptions = (
  jsonData: Partial<DataSourceOptions> = {},
  overrides: Partial<Omit<Settings, 'jsonData'>> = {}
): Settings => ({
  id: 1,
  uid: 'google-datasource',
  orgId: 1,
  name: 'Google data source',
  type: 'google-datasource',
  typeName: 'Google data source',
  typeLogoUrl: '',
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
  ...overrides,
  jsonData: { authenticationType: GoogleAuthType.JWT, ...jsonData },
});

export const JWT_CONFIGURED = createOptions(
  {
    authenticationType: GoogleAuthType.JWT,
    clientEmail: 'grafana@my-project.iam.gserviceaccount.com',
    defaultProject: 'my-project',
    tokenUri: 'https://oauth2.googleapis.com/token',
  },
  { secureJsonFields: { privateKey: true } }
);

export const JWT_KEY_PATH = createOptions({
  authenticationType: GoogleAuthType.JWT,
  clientEmail: 'grafana@my-project.iam.gserviceaccount.com',
  defaultProject: 'my-project',
  tokenUri: 'https://oauth2.googleapis.com/token',
  privateKeyPath: '/etc/secrets/google/private-key.pem',
});

export const WIF_CONFIGURED: Partial<DataSourceOptions> = {
  authenticationType: GoogleAuthType.WIF,
  workloadIdentityPoolProvider: 'projects/123456/locations/global/workloadIdentityPools/my-pool/providers/my-provider',
  wifServiceAccountEmail: 'grafana@my-project.iam.gserviceaccount.com',
  defaultProject: 'my-project',
  oauthPassThru: true,
};

export const IMPERSONATION: Partial<DataSourceOptions> = {
  usingImpersonation: true,
  serviceAccountToImpersonate: 'reader@my-project.iam.gserviceaccount.com',
};

interface EditorProps {
  options: Settings;
  onOptionsChange: (options: Settings) => void;
}

/**
 * Keeps the options in state so the wrapped editor is interactive, and shows the settings
 * the editor would save below it.
 */
export function StatefulEditor<P extends EditorProps>({
  component: Component,
  ...props
}: P & { component: React.ComponentType<P> }) {
  const [options, setOptions] = useState(props.options);
  const editorProps = {
    ...props,
    options,
    onOptionsChange: (next: Settings) => {
      setOptions(next);
      props.onOptionsChange(next);
    },
  } as unknown as P;

  return (
    <>
      <Component {...editorProps} />
      <details open style={{ marginTop: 16 }}>
        <summary>Saved settings</summary>
        <pre>
          {JSON.stringify(
            {
              jsonData: options.jsonData,
              secureJsonData: options.secureJsonData,
              secureJsonFields: options.secureJsonFields,
            },
            null,
            2
          )}
        </pre>
      </details>
    </>
  );
}
