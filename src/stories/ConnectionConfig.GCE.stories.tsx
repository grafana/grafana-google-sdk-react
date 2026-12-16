import { GoogleAuthType } from '../types';
import { connectionConfigMeta, type ConnectionConfigStory } from './connectionConfig';
import { createOptions, IMPERSONATION } from './fixtures';

export default { ...connectionConfigMeta, title: 'Connection Editor/GCE Default Service Account' };

export const NotConfigured: ConnectionConfigStory = {
  name: 'Not configured',
  args: { options: createOptions({ authenticationType: GoogleAuthType.GCE }) },
};

export const WithDefaultProject: ConnectionConfigStory = {
  name: 'With default project',
  args: { options: createOptions({ authenticationType: GoogleAuthType.GCE, defaultProject: 'my-project' }) },
};

export const WithImpersonation: ConnectionConfigStory = {
  name: 'With service account impersonation',
  args: {
    options: createOptions({ authenticationType: GoogleAuthType.GCE, defaultProject: 'my-project', ...IMPERSONATION }),
  },
};
