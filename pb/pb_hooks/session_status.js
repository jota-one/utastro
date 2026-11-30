// A session is paused or cancelled when it carries an event type whose xid is
// `break:<reason>` or `cancelled:<reason>`. Browser counterpart:
// src/utils/sessionStatus.ts; tests/unit/sessionStatus.test.ts holds both
// implementations to the same answer.

const PAUSED_PREFIX = 'break:'
const CANCELLED_PREFIX = 'cancelled:'

const sessionStatusFromXids = xids => {
  const reason = prefix => {
    const xid = xids.find(value => !!value && value.startsWith(prefix))
    return xid ? xid.slice(prefix.length) : null
  }
  return { paused: reason(PAUSED_PREFIX), cancelled: reason(CANCELLED_PREFIX) }
}

module.exports = { sessionStatusFromXids }
