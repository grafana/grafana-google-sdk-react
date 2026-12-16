import { makeSettings } from './testUtils';
import { GoogleAuthType, WIF_APPLICATION_AUTH_TYPE } from './types';
import { getOptionsWithDefaults, isWIFApplicationIdentity } from './utils';

describe('isWIFApplicationIdentity', () => {
  it('is true for WIF in application identity mode', () => {
    expect(isWIFApplicationIdentity({ authenticationType: GoogleAuthType.WIF, wifIdentityMode: 'application' })).toBe(
      true
    );
  });

  it('is true for the workloadIdentityFederationApp alias', () => {
    expect(WIF_APPLICATION_AUTH_TYPE).toBe('workloadIdentityFederationApp');
    expect(isWIFApplicationIdentity({ authenticationType: WIF_APPLICATION_AUTH_TYPE })).toBe(true);
  });

  it('is false for WIF in user identity mode, or with no mode set', () => {
    expect(isWIFApplicationIdentity({ authenticationType: GoogleAuthType.WIF, wifIdentityMode: 'user' })).toBe(false);
    expect(isWIFApplicationIdentity({ authenticationType: GoogleAuthType.WIF })).toBe(false);
  });

  it('is false for other auth types, even with an application mode set', () => {
    expect(isWIFApplicationIdentity({ authenticationType: GoogleAuthType.JWT, wifIdentityMode: 'application' })).toBe(
      false
    );
    expect(isWIFApplicationIdentity({ authenticationType: GoogleAuthType.ForwardOAuthIdentity })).toBe(false);
  });
});

describe('getOptionsWithDefaults', () => {
  it('defaults to JWT', () => {
    expect(getOptionsWithDefaults(makeSettings({ authenticationType: '' })).jsonData.authenticationType).toBe(
      GoogleAuthType.JWT
    );
  });

  it('turns the workloadIdentityFederationApp alias into WIF in application identity mode', () => {
    const options = makeSettings({
      authenticationType: WIF_APPLICATION_AUTH_TYPE,
      oauthPassThru: true,
      wifIdpClientId: 'id',
    });
    const result = getOptionsWithDefaults(options);

    expect(result.jsonData).toEqual({
      authenticationType: GoogleAuthType.WIF,
      wifIdentityMode: 'application',
      oauthPassThru: false,
      wifIdpClientId: 'id',
    });
    expect(isWIFApplicationIdentity(result.jsonData)).toBe(true);
  });

  it('returns the same options when nothing needs to change', () => {
    const options = makeSettings({ authenticationType: GoogleAuthType.WIF, wifIdentityMode: 'application' });
    expect(getOptionsWithDefaults(options)).toBe(options);
  });
});
