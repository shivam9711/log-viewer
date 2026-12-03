export enum EventTypes {
  alert = 'ALERT',
  flow = 'FLOW',
  dns = 'DNS',
  http = 'HTTP',
  fileinfo = 'FILEINFO',
  ssh = 'SSH',
  anomaly = 'ANOMALY',
}

export const getEventType = (Type: unknown) => {
  if (typeof Type !== 'string') return 'unknown';

  const normalized = Type.trim().toUpperCase();

  if (Object.values(EventTypes).includes(normalized as EventTypes)) {
    return normalized as EventTypes;
  }

  return 'unknown';
};