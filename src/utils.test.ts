import { GoogleAuthType, WIF_APPLICATION_AUTH_TYPE } from './types';
import { isWIFApplicationIdentity } from './utils';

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
