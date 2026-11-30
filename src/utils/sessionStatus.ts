// A session is paused or cancelled when it carries an event type whose xid is
// `break:<reason>` or `cancelled:<reason>` (e.g. `break:summer`,
// `cancelled:rain`), as in the legacy urban-training app. The reason feeds the
// `sessions_cancelled_<reason>_title` label.
//
// The PocketBase subscription guard applies the same rule in
// pb/pb_hooks/session_status.js; tests/unit/sessionStatus.test.ts holds both
// implementations to the same answer.

export type SessionStatus = {
  paused: string | null
  cancelled: string | null
}

const PAUSED_PREFIX = 'break:'
const CANCELLED_PREFIX = 'cancelled:'

export const isStatusXid = (xid: string | undefined): boolean =>
  !!xid && (xid.startsWith(PAUSED_PREFIX) || xid.startsWith(CANCELLED_PREFIX))

export const sessionStatusFromXids = (
  xids: (string | undefined)[],
): SessionStatus => {
  const reason = (prefix: string): string | null => {
    const xid = xids.find(value => !!value && value.startsWith(prefix))
    return xid ? xid.slice(prefix.length) : null
  }
  return { paused: reason(PAUSED_PREFIX), cancelled: reason(CANCELLED_PREFIX) }
}
