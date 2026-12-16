import { GoogleAuthType } from '../types';
import { connectionConfigMeta, type ConnectionConfigStory } from './connectionConfig';
import { createOptions } from './fixtures';

export default { ...connectionConfigMeta, title: 'Connection Editor/Forward OAuth Identity' };

export const NotConfigured: ConnectionConfigStory = {
  name: 'Not configured',
  args: {
    options: createOptions({ authenticationType: GoogleAuthType.ForwardOAuthIdentity, oauthPassThru: true }),
  },
};

export const Configured: ConnectionConfigStory = {
  args: {
    options: createOptions({
      authenticationType: GoogleAuthType.ForwardOAuthIdentity,
      oauthPassThru: true,
      defaultProject: 'my-project',
    }),
  },
};

/** Forward OAuth Identity is saved, but the plugin doesn't offer it: no auth type button is selected. */
export const SavedButNotEnabled: ConnectionConfigStory = {
  name: 'Saved but enableOAuthPassthrough off',
  args: {
    options: createOptions({
      authenticationType: GoogleAuthType.ForwardOAuthIdentity,
      oauthPassThru: true,
      defaultProject: 'my-project',
    }),
    enableOAuthPassthrough: false,
  },
};
