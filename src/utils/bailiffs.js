import { adminGetLawyerVerifications } from '../api/api';

export const isBailiff = (r) => r?.providerType === 'BAILIFF';

/** Bailiffs share the verification list with lawyers on the server; keep only bailiffs. */
export const loadBailiffs = async (status = 'ALL') => {
  const list = await adminGetLawyerVerifications(status);
  return (Array.isArray(list) ? list : []).filter(isBailiff);
};

export const loadBailiff = async (userId) => {
  const list = await loadBailiffs('ALL');
  return list.find((b) => b.userId === userId) || null;
};

export const verificationTone = { PENDING: 'warning', VERIFIED: 'success', REJECTED: 'danger', NOT_SUBMITTED: 'neutral' };
export const verificationLabel = { PENDING: 'To verify', VERIFIED: 'Verified', REJECTED: 'Rejected', NOT_SUBMITTED: 'Not submitted' };
