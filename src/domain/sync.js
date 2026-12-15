/**
 * Local-first offline sync queue with conflict-safe Last-Write-Wins (LWW) resolution.
 */

export function createSyncAction(type, payload, clientTimestamp = new Date().toISOString()) {
  return {
    id: `${type}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type,
    payload,
    clientTimestamp,
    synced: false,
  };
}

export function resolveConflictLWW(localRecord, remoteRecord) {
  if (!localRecord) return remoteRecord;
  if (!remoteRecord) return localRecord;
  const localTime = new Date(localRecord.updatedAt || localRecord.clientTimestamp || 0).getTime();
  const remoteTime = new Date(remoteRecord.updatedAt || remoteRecord.clientTimestamp || 0).getTime();
  return localTime >= remoteTime ? localRecord : remoteRecord;
}
