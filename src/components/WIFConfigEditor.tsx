import {
  type DataSourceSettings,
  onUpdateDatasourceJsonDataOption,
  updateDatasourcePluginJsonDataOption,
  updateDatasourcePluginResetOption,
  updateDatasourcePluginSecureJsonDataOption,
} from '@grafana/data';
import { Alert, Field, Input, RadioButtonGroup, SecretInput } from '@grafana/ui';
import React, { useState } from 'react';
import { TEST_IDS } from '../testIds';
import {
  type DataSourceOptions,
  type DataSourceSecureJsonData,
  type WIFIdentityMode,
  WIFIdentityModes,
} from '../types';

export interface WIFConfigEditorProps {
  options: DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>;
  onOptionsChange: (options: DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>) => void;
  /**
   * Shows the Identity mode setting, which lets the user federate an application identity
   * (OAuth2 client credentials) instead of the signed-in user. Enable it only when the data
   * source's backend supports application identity mode.
   */
  enableWIFApplicationMode?: boolean;
}

const IDENTITY_MODE_OPTIONS: Array<{ label: string; value: WIFIdentityMode; description: string }> = [
  {
    label: 'User',
    value: WIFIdentityModes.User,
    description: "Federates the signed-in user's token. Requires an active user session.",
  },
  {
    label: 'Application',
    value: WIFIdentityModes.Application,
    description: 'Federates an application identity. Works for alerting, scheduled reports and public dashboards.',
  },
];

const parseScopes = (value: string): string[] => value.split(/[\s,]+/).filter(Boolean);

export function WIFConfigEditor({ options, onOptionsChange, enableWIFApplicationMode }: WIFConfigEditorProps) {
  const onChange = (key: keyof DataSourceOptions) =>
    onUpdateDatasourceJsonDataOption({ options, onOptionsChange }, key);

  return (
    <>
      <Field
        label="Workload Identity Pool Provider"
        description="Full resource name of the workload identity pool provider (e.g. projects/123/locations/global/workloadIdentityPools/my-pool/providers/my-provider)"
      >
        <Input
          id="workloadIdentityPoolProvider"
          width={80}
          value={options.jsonData.workloadIdentityPoolProvider || ''}
          placeholder="projects/<number>/locations/global/workloadIdentityPools/<pool>/providers/<provider>"
          onChange={onChange('workloadIdentityPoolProvider')}
          data-testid={TEST_IDS.workloadIdentityPoolProviderInput}
        />
      </Field>

      <Field
        label="Service account email"
        description="Optional. If set, the federated identity impersonates this service account when calling Google APIs."
      >
        <Input
          id="wifServiceAccountEmail"
          width={80}
          value={options.jsonData.wifServiceAccountEmail || ''}
          placeholder="name@project.iam.gserviceaccount.com"
          onChange={onChange('wifServiceAccountEmail')}
          data-testid={TEST_IDS.wifServiceAccountEmailInput}
        />
      </Field>

      <Field label="Default project">
        <Input
          id="defaultProject"
          width={60}
          value={options.jsonData.defaultProject || ''}
          onChange={onChange('defaultProject')}
        />
      </Field>

      {enableWIFApplicationMode && <WIFIdentityModeConfig options={options} onOptionsChange={onOptionsChange} />}
    </>
  );
}

type WIFIdentityModeConfigProps = Omit<WIFConfigEditorProps, 'enableWIFApplicationMode'>;

/**
 * The Identity mode setting and, in application mode, the identity provider the application
 * token is fetched from.
 */
function WIFIdentityModeConfig({ options, onOptionsChange }: WIFIdentityModeConfigProps) {
  const { jsonData, secureJsonFields } = options;
  const mode: WIFIdentityMode = jsonData.wifIdentityMode ?? WIFIdentityModes.User;
  const isApplication = mode === WIFIdentityModes.Application;
  // Keep the raw text so typing separators isn't undone by re-rendering the parsed list.
  const [scopesText, setScopesText] = useState((jsonData.wifIdpScopes ?? []).join(' '));

  const onModeChange = (value: WIFIdentityMode) => {
    onOptionsChange({
      ...options,
      jsonData: {
        ...jsonData,
        wifIdentityMode: value,
        // Only user mode forwards the signed-in user's token.
        oauthPassThru: value === WIFIdentityModes.User,
      },
    });
  };

  return (
    <>
      <Field
        label="Identity mode"
        description="Which identity is federated to Google Cloud."
        data-testid={TEST_IDS.wifIdentityModeRadio}
      >
        <RadioButtonGroup options={IDENTITY_MODE_OPTIONS} value={mode} onChange={onModeChange} />
      </Field>
      {!isApplication && (
        <Alert title="Alerting is not supported in User mode" severity="info">
          The signed-in user&apos;s token is forwarded, so alert rules, scheduled reports and public dashboards
          can&apos;t use this data source. Choose Application to run without a user session.
        </Alert>
      )}
      {isApplication && (
        <>
          <Field
            label="Identity provider token URL"
            description="OAuth2 token endpoint of the identity provider (client credentials grant). Entra ID: https://login.microsoftonline.com/<tenant>/oauth2/v2.0/token. Okta: https://<org>.okta.com/oauth2/<authorization-server-id>/v1/token."
            required
          >
            <Input
              id="wifIdpTokenUrl"
              width={80}
              value={jsonData.wifIdpTokenUrl ?? ''}
              placeholder="https://login.microsoftonline.com/<tenant>/oauth2/v2.0/token"
              onChange={(e) =>
                updateDatasourcePluginJsonDataOption(
                  { options, onOptionsChange },
                  'wifIdpTokenUrl',
                  e.currentTarget.value
                )
              }
              data-testid={TEST_IDS.wifIdpTokenUrlInput}
            />
          </Field>
          <Field
            label="Client ID"
            description="Client ID of the application (Entra ID service principal or Okta service app) whose identity is federated."
            required
          >
            <Input
              id="wifIdpClientId"
              width={80}
              value={jsonData.wifIdpClientId ?? ''}
              onChange={(e) =>
                updateDatasourcePluginJsonDataOption(
                  { options, onOptionsChange },
                  'wifIdpClientId',
                  e.currentTarget.value
                )
              }
              data-testid={TEST_IDS.wifIdpClientIdInput}
            />
          </Field>
          <Field label="Client secret" required>
            <SecretInput
              id="wifIdpClientSecret"
              width={80}
              isConfigured={Boolean(secureJsonFields?.wifIdpClientSecret)}
              value={options.secureJsonData?.wifIdpClientSecret ?? ''}
              onReset={() => updateDatasourcePluginResetOption({ options, onOptionsChange }, 'wifIdpClientSecret')}
              onChange={(e) =>
                updateDatasourcePluginSecureJsonDataOption(
                  { options, onOptionsChange },
                  'wifIdpClientSecret',
                  e.currentTarget.value
                )
              }
              data-testid={TEST_IDS.wifIdpClientSecretInput}
            />
          </Field>
          <Field
            label="Scopes"
            required
            description="Space or comma separated. Entra ID: api://<app-id>/.default. Okta: a scope defined on the custom authorization server."
          >
            <Input
              id="wifIdpScopes"
              width={80}
              value={scopesText}
              placeholder="api://<app-id>/.default"
              onChange={(e) => {
                setScopesText(e.currentTarget.value);
                updateDatasourcePluginJsonDataOption(
                  { options, onOptionsChange },
                  'wifIdpScopes',
                  parseScopes(e.currentTarget.value)
                );
              }}
              data-testid={TEST_IDS.wifIdpScopesInput}
            />
          </Field>
        </>
      )}
    </>
  );
}
