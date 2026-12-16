import { GoogleAuthType } from '../types';
import { connectionConfigMeta, type ConnectionConfigStory } from './connectionConfig';
import { createOptions, IMPERSONATION, JWT_CONFIGURED, JWT_KEY_PATH } from './fixtures';

export default { ...connectionConfigMeta, title: 'Connection Editor/JWT' };

export const NoAuthTypeSaved: ConnectionConfigStory = {
  name: 'No authentication type saved (defaults to JWT)',
  args: { options: createOptions({ authenticationType: '' }) },
};

export const NotConfigured: ConnectionConfigStory = {
  name: 'Not configured',
  args: { options: createOptions({ authenticationType: GoogleAuthType.JWT }) },
};

export const ConfiguredWithKey: ConnectionConfigStory = {
  name: 'Configured with private key',
  args: { options: JWT_CONFIGURED },
};

export const ConfiguredWithKeyPath: ConnectionConfigStory = {
  name: 'Configured with private key path',
  args: { options: JWT_KEY_PATH },
};

export const WithImpersonation: ConnectionConfigStory = {
  name: 'With service account impersonation',
  args: { options: { ...JWT_CONFIGURED, jsonData: { ...JWT_CONFIGURED.jsonData, ...IMPERSONATION } } },
};
