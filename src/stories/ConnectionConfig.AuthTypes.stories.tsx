import { connectionConfigMeta, type ConnectionConfigStory } from './connectionConfig';

/** Which authentication types are offered, depending on the `enableWIF` and `enableOAuthPassthrough` props. */
export default { ...connectionConfigMeta, title: 'Connection Editor/Authentication types' };

export const JWTAndGCEOnly: ConnectionConfigStory = {
  name: 'JWT and GCE only',
  args: { enableWIF: false, enableOAuthPassthrough: false },
};

export const WithWIF: ConnectionConfigStory = {
  name: 'With Workload Identity Federation',
  args: { enableWIF: true, enableOAuthPassthrough: false },
};

export const WithOAuthPassthrough: ConnectionConfigStory = {
  name: 'With Forward OAuth Identity',
  args: { enableWIF: false, enableOAuthPassthrough: true },
};

export const AllTypes: ConnectionConfigStory = {
  name: 'All types',
  args: { enableWIF: true, enableOAuthPassthrough: true },
};
