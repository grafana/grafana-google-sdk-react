# Change Log

All notable changes to this project will be documented in this file.

## v0.8.0

- Add the Workload Identity Federation application identity mode, opt-in via the new `enableWIFApplicationMode` prop on `AuthConfig` and `WIFConfigEditor` (and on `ConnectionConfig`, where it also requires `enableWIF`). When enabled, the WIF editor shows an Identity mode setting: `User` (the default) forwards the signed-in user's token, and `Application` federates an identity provider application with the OAuth2 client credentials grant, so the data source works without a user session (alerting, scheduled reports, public dashboards). Introduces `wifIdentityMode`, `wifIdpTokenUrl`, `wifIdpClientId` and `wifIdpScopes` on `DataSourceOptions`, `wifIdpClientSecret` on `DataSourceSecureJsonData`, the `WIFIdentityMode` type and `WIFIdentityModes` constant, the `WIF_APPLICATION_AUTH_TYPE` alias constant and the `isWIFApplicationIdentity` helper.
- `AuthConfig` no longer turns on `oauthPassThru` when Workload Identity Federation is selected in application identity mode.
- The config editor shows a data source saved with the `workloadIdentityFederationApp` alias as Workload Identity Federation in application identity mode, and saves it in that form.
- Accept React 18 again: the peer dependencies are now `^18.2.0 || ^19.0.0` for `react` and `react-dom`, and `>=11.6.0` for `@grafana/data` and `@grafana/ui`. v0.7.0 narrowed them to React 19 without changing the source, which blocked plugins that still support Grafana versions running React 18.

## v0.7.0

- Add support for React 19, updating the peer dependencies for `react` and `react-dom` to `^19.0.0`. This also updates the peer dependencies for `@grafana/data` and `@grafana/ui` to `^13.2.0`, which supports React 19.

## v0.6.1

- Remove lodash usage

## v0.6.0

- Add Forward OAuth Identity auth type, opt-in via the new `enableOAuthPassthrough` prop on `ConnectionConfig`. Introduces `GoogleAuthType.ForwardOAuthIdentity`, an `oauthPassThru` field on `DataSourceOptions`, an `OAuthPassthroughConfigEditor` component that captures the required default project, and an `OAUTH_PASSTHROUGH_AUTH_TYPE_OPTION` constant for consumers composing their own auth option list.

## v0.5.0

- Add Workload Identity Federation (WIF) auth type, opt-in via the new `enableWIF` prop on `ConnectionConfig`. Introduces `GoogleAuthType.WIF`, `workloadIdentityPoolProvider` and `wifServiceAccountEmail` fields on `DataSourceOptions`, a `WIFConfigEditor` component, and a `WIF_AUTH_TYPE_OPTION` constant for consumers composing their own auth option list.

## v0.4.1

- Fix publish workflow to use Trusted Publishing

## v0.4.0

- Update dev dependencies
- Bumped grafana peer dependencies to 11.6.0
- Removed support for old SecretInput component that was needed for v8 support

## v0.3.5

- Fix `getOptionsWithDefaults` function to call `onOptionsChange` to persist the default value

## v0.3.4

- Enable service account impersonation by default in `ConnectionConfig` component

## v0.3.3

- Add `showServiceAccountImpersonationConfig` prop to `AuthConfig` component

## v0.3.2

- Fix package.jon repository URL
- Fix build to emit CJS files

## v0.3.1

- Fix: do not mutate the options object

## v0.3.0

- Add service account impersonation support

## v0.2.0

- Update package bundling to emit ESM and CJS modules
- Raise minimum Grafana version to 10.4.0

## v0.1.2

- Fix config options disappearing.

## v0.1.1

- Move grafana dependencies to peerDependencies
- Remove GitHub package release

## v0.1.0

- Export AuthConfig.tsx that can be reused without the infobox
- JWTForm can now take private key path instead of private key // You need to handle it in the backend
- GoogleAuthType is now a const instead of enum type
- Bump grafana packages to 9.4.1

## v0.0.4

- Fix: make JWT file input accessible via keyboard

## v0.0.3

- Fix: preserve JWT details when switching auth type

## v0.0.2

- Fix reset button

## v0.0.1

- Initial Release
