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
  // When the `options` arg changes (for example in Storybook Controls), reset the state and remount
  // the editor, since the auth editors initialize local state from their options on mount.
  // Compared by value so a new object with the same settings doesn't discard the user's edits.
  const incoming = JSON.stringify(props.options);
  const [source, setSource] = useState(incoming);
  const [revision, setRevision] = useState(0);
  if (incoming !== source) {
    setSource(incoming);
    setOptions(props.options);
    setRevision(revision + 1);
  }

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
      <Component key={revision} {...editorProps} />
      <SettingsPreview
        settings={{
          jsonData: options.jsonData,
          secureJsonData: redact(options.secureJsonData),
          secureJsonFields: options.secureJsonFields,
        }}
      />
    </>
  );
}

export const REDACTED = '[redacted]';

/** Replaces every set value with a placeholder, so secrets typed into a story aren't shown in plain text. */
export const redact = <T extends object>(values: T | undefined): Record<keyof T, string> | undefined =>
  values &&
  (Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value ? REDACTED : value])) as Record<
    keyof T,
    string
  >);

export function SettingsPreview({ settings, title = 'Saved settings' }: { settings: unknown; title?: string }) {
  return (
    <details open style={{ marginTop: 16 }}>
      <summary>{title}</summary>
      <pre>{JSON.stringify(settings, null, 2)}</pre>
    </details>
  );
}
