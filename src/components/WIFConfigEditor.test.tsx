import { type DataSourceSettings } from '@grafana/data';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { TEST_IDS } from '../testIds';
import {
  type DataSourceOptions,
  type DataSourceSecureJsonData,
  GoogleAuthType,
  WIF_APPLICATION_AUTH_TYPE,
} from '../types';
import { AuthConfig } from './AuthConfig';
import { WIFConfigEditor } from './WIFConfigEditor';
import { GOOGLE_AUTH_TYPE_OPTIONS, WIF_AUTH_TYPE_OPTION } from '../constants';

type Settings = DataSourceSettings<DataSourceOptions, DataSourceSecureJsonData>;

const makeOptions = (jsonData: Partial<DataSourceOptions> = {}, secureJsonFields: Settings['secureJsonFields'] = {}) =>
  ({
    jsonData: { authenticationType: GoogleAuthType.WIF, oauthPassThru: true, ...jsonData },
    secureJsonFields,
    secureJsonData: {},
  }) as unknown as Settings;

describe('WIFConfigEditor', () => {
  it('does not show the identity mode setting unless application mode is enabled', () => {
    render(<WIFConfigEditor options={makeOptions({ wifIdentityMode: 'application' })} onOptionsChange={jest.fn()} />);

    expect(screen.getByTestId(TEST_IDS.workloadIdentityPoolProviderInput)).toBeInTheDocument();
    expect(screen.queryByText('Identity mode')).not.toBeInTheDocument();
    expect(screen.queryByText('Alerting is not supported in User mode')).not.toBeInTheDocument();
    expect(screen.queryByTestId(TEST_IDS.wifIdpTokenUrlInput)).not.toBeInTheDocument();
  });

  describe('with application mode enabled', () => {
    it('defaults to user mode, warns about alerting and hides the identity provider fields', () => {
      render(<WIFConfigEditor options={makeOptions()} onOptionsChange={jest.fn()} enableWIFApplicationMode />);

      expect(screen.getByTestId(TEST_IDS.wifIdentityModeRadio)).toBeInTheDocument();
      expect(screen.getByLabelText('User')).toBeChecked();
      expect(screen.getByText('Alerting is not supported in User mode')).toBeInTheDocument();
      expect(screen.queryByTestId(TEST_IDS.wifIdpTokenUrlInput)).not.toBeInTheDocument();
    });

    it('shows the identity provider fields in application mode', () => {
      render(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application' })}
          onOptionsChange={jest.fn()}
          enableWIFApplicationMode
        />
      );

      expect(screen.queryByText('Alerting is not supported in User mode')).not.toBeInTheDocument();
      expect(screen.getByTestId(TEST_IDS.wifIdpTokenUrlInput)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_IDS.wifIdpClientIdInput)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_IDS.wifIdpClientSecretInput)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_IDS.wifIdpScopesInput)).toBeInTheDocument();
    });

    it('turns off oauthPassThru when switching to application mode, and back on for user mode', () => {
      const onOptionsChange = jest.fn();
      const { rerender } = render(
        <WIFConfigEditor options={makeOptions()} onOptionsChange={onOptionsChange} enableWIFApplicationMode />
      );

      fireEvent.click(screen.getByLabelText('Application'));
      expect(onOptionsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({
          jsonData: expect.objectContaining({ wifIdentityMode: 'application', oauthPassThru: false }),
        })
      );

      rerender(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application', oauthPassThru: false })}
          onOptionsChange={onOptionsChange}
          enableWIFApplicationMode
        />
      );
      fireEvent.click(screen.getByLabelText('User'));
      expect(onOptionsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ jsonData: expect.objectContaining({ wifIdentityMode: 'user', oauthPassThru: true }) })
      );
    });

    it('stores the token URL and client ID in jsonData', () => {
      const onOptionsChange = jest.fn();
      render(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application' })}
          onOptionsChange={onOptionsChange}
          enableWIFApplicationMode
        />
      );

      fireEvent.change(screen.getByTestId(TEST_IDS.wifIdpTokenUrlInput), {
        target: { value: 'https://idp.example.com/token' },
      });
      expect(onOptionsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({
          jsonData: expect.objectContaining({ wifIdpTokenUrl: 'https://idp.example.com/token' }),
        })
      );

      fireEvent.change(screen.getByTestId(TEST_IDS.wifIdpClientIdInput), { target: { value: 'client-id' } });
      expect(onOptionsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ jsonData: expect.objectContaining({ wifIdpClientId: 'client-id' }) })
      );
    });

    it('stores the client secret in secureJsonData', () => {
      const onOptionsChange = jest.fn();
      render(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application' })}
          onOptionsChange={onOptionsChange}
          enableWIFApplicationMode
        />
      );

      fireEvent.change(screen.getByTestId(TEST_IDS.wifIdpClientSecretInput), { target: { value: 'secret' } });
      const settings = onOptionsChange.mock.lastCall[0];
      expect(settings.secureJsonData).toEqual(expect.objectContaining({ wifIdpClientSecret: 'secret' }));
      expect(settings.jsonData).not.toHaveProperty('wifIdpClientSecret');
    });

    it('stores scopes as a list', () => {
      const onOptionsChange = jest.fn();
      render(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application' })}
          onOptionsChange={onOptionsChange}
          enableWIFApplicationMode
        />
      );

      fireEvent.change(screen.getByTestId(TEST_IDS.wifIdpScopesInput), { target: { value: 'a b,c' } });
      expect(onOptionsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ jsonData: expect.objectContaining({ wifIdpScopes: ['a', 'b', 'c'] }) })
      );
    });

    it('shows the client secret as configured and offers a reset', () => {
      render(
        <WIFConfigEditor
          options={makeOptions({ wifIdentityMode: 'application' }, { wifIdpClientSecret: true })}
          onOptionsChange={jest.fn()}
          enableWIFApplicationMode
        />
      );

      expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument();
    });
  });
});

describe('AuthConfig oauthPassThru', () => {
  const authOptions = [...GOOGLE_AUTH_TYPE_OPTIONS, WIF_AUTH_TYPE_OPTION];

  const selectWIF = (jsonData: Partial<DataSourceOptions>) => {
    const onOptionsChange = jest.fn();
    render(
      <AuthConfig
        authOptions={authOptions}
        options={makeOptions({ authenticationType: GoogleAuthType.JWT, oauthPassThru: false, ...jsonData })}
        onOptionsChange={onOptionsChange}
        enableWIFApplicationMode
      />
    );
    fireEvent.click(screen.getByLabelText(TEST_IDS.authTypeButtonWIF));
    return onOptionsChange;
  };

  it('is turned on when selecting WIF in user mode', () => {
    const onOptionsChange = selectWIF({});
    expect(onOptionsChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        jsonData: expect.objectContaining({ authenticationType: GoogleAuthType.WIF, oauthPassThru: true }),
      })
    );
  });

  it('stays off when selecting WIF in application mode', () => {
    const onOptionsChange = selectWIF({ wifIdentityMode: 'application' });
    expect(onOptionsChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        jsonData: expect.objectContaining({ authenticationType: GoogleAuthType.WIF, oauthPassThru: false }),
      })
    );
  });

  it('passes the opt-in through to the WIF editor', () => {
    render(
      <AuthConfig
        authOptions={authOptions}
        options={makeOptions()}
        onOptionsChange={jest.fn()}
        enableWIFApplicationMode
      />
    );
    expect(screen.getByTestId(TEST_IDS.wifIdentityModeRadio)).toBeInTheDocument();
  });

  it('shows a data source saved with the workloadIdentityFederationApp alias as WIF in application mode', () => {
    const onOptionsChange = jest.fn();
    render(
      <AuthConfig
        authOptions={authOptions}
        options={makeOptions({ authenticationType: WIF_APPLICATION_AUTH_TYPE, oauthPassThru: undefined })}
        onOptionsChange={onOptionsChange}
        enableWIFApplicationMode
      />
    );

    expect(screen.getByLabelText(TEST_IDS.authTypeButtonWIF)).toBeChecked();
    expect(screen.getByLabelText('Application')).toBeChecked();
    expect(screen.getByTestId(TEST_IDS.wifIdpTokenUrlInput)).toBeInTheDocument();
    expect(onOptionsChange).toHaveBeenCalledWith(
      expect.objectContaining({
        jsonData: expect.objectContaining({
          authenticationType: GoogleAuthType.WIF,
          wifIdentityMode: 'application',
          oauthPassThru: false,
        }),
      })
    );
  });

  it('does not show the identity mode setting without the opt-in', () => {
    render(<AuthConfig authOptions={authOptions} options={makeOptions()} onOptionsChange={jest.fn()} />);
    expect(screen.queryByTestId(TEST_IDS.wifIdentityModeRadio)).not.toBeInTheDocument();
  });
});
