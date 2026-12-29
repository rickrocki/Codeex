// A lost POST response can precede the desktop's receipt. Keep the original
// outbox lease during the checks so only the outbox can decide to send again.
const RECHECK_MS = 1500;
const CHECK_LIMIT_MS = 2500;

async function confirmInterruptedSend(api, entry, settle) {
  const {sessionId, clientMessageId} = entry;
  const failedAt = Date.now();
  let deadline;
  const expired = new Promise(resolve => {
    deadline = setTimeout(() => resolve(null), CHECK_LIMIT_MS);
  });
  const check = async () => {
    try {
      const receipt = await api.sessionDelivery(sessionId, clientMessageId);
      return receipt?.delivered === true;
    } catch {
      return false;
    }
  };
  try {
    const first = await Promise.race([check(), expired]);
    if (first) return 'delivered';
    if (first !== null) {
      const remaining = RECHECK_MS - (Date.now() - failedAt);
      if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining));
      if (Date.now() - failedAt < CHECK_LIMIT_MS && await Promise.race([check(), expired])) {
        return 'delivered';
      }
    }
  } finally {
    clearTimeout(deadline);
  }
  // Count the checks against the existing backoff, starting at the POST error.
  await settle(clientMessageId, 'unknown', failedAt);
}

module.exports = {confirmInterruptedSend};
