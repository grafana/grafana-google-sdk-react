import { GoogleAuthType } from '../types';
import { connectionConfigMeta, type ConnectionConfigStory } from './connectionConfig';
import { createOptions, IMPERSONATION, WIF_CONFIGURED } from './fixtures';

export default { ...connectionConfigMeta, title: 'Connection Editor/Workload Identity Federation' };

export const NotConfigured: ConnectionConfigStory = {
  name: 'Not configured',
  args: { options: createOptions({ authenticationType: GoogleAuthType.WIF, oauthPassThru: true }) },
};

export const Configured: ConnectionConfigStory = {
  args: { options: createOptions(WIF_CONFIGURED) },
};

export const WithoutServiceAccount: ConnectionConfigStory = {
  name: 'Without service account email',
  args: { options: createOptions({ ...WIF_CONFIGURED, wifServiceAccountEmail: undefined }) },
};

export const WithImpersonation: ConnectionConfigStory = {
  name: 'With service account impersonation',
  args: { options: createOptions({ ...WIF_CONFIGURED, ...IMPERSONATION }) },
};

/** WIF is saved, but the plugin doesn't offer it: no auth type button is selected. */
export const SavedButNotEnabled: ConnectionConfigStory = {
  name: 'Saved but enableWIF off',
  args: { options: createOptions(WIF_CONFIGURED), enableWIF: false },
};
