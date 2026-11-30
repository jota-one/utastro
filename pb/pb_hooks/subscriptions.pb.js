/// <reference path="../pb_data/types.d.ts" />

// Mirrors the legacy Nuxt API guards:
// - participants cannot subscribe to a session that already started
// - coaches cannot subscribe to a terminated session, unless they are admin
// Added: nobody but admins can subscribe to a paused or cancelled session (the
// legacy app only hid the button).
onRecordCreateRequest(e => {
  const { sessionStatusFromXids } = require(`${__hooks}/session_status.js`)
  const eventId = e.record.getString('event')
  const event = e.app.findRecordById('ut_events', eventId)
  const now = new Date()
  const asStaff = e.record.getBool('is_event_admin')
  const role = e.auth ? e.auth.getString('role') : ''
  const isAdmin = role === 'admin' || role === 'superadmin'

  const typeIds = event.getStringSlice('types')
  const xids = typeIds.length
    ? e.app
        .findRecordsByIds('ut_event_types', typeIds)
        .map(type => type.getString('xid'))
    : []
  const status = sessionStatusFromXids(xids)
  if ((status.paused || status.cancelled) && !isAdmin) {
    throw new BadRequestError(
      status.paused ? 'Event is paused' : 'Event is cancelled',
    )
  }

  const parseDate = value => new Date(value.replace(' ', 'T'))

  if (asStaff) {
    const endDate = parseDate(event.getString('end_date'))
    if (endDate < now && !isAdmin) {
      throw new BadRequestError('Event is terminated')
    }
  } else {
    const startDate = parseDate(event.getString('start_date'))
    if (startDate < now) {
      throw new BadRequestError('Subscriptions closed')
    }

    const publishDate = parseDate(event.getString('subscription_publish_date'))
    if (publishDate > now) {
      throw new BadRequestError('Subscriptions not open yet')
    }
  }

  e.next()
}, 'ut_subscriptions')

// The capacity limit is enforced by the ut_subscriptions_capacity SQLite
// trigger (see the corresponding migration): concurrent create requests
// share PocketBase's writer connection through savepoints, so any
// hook-level count sees the uncommitted inserts of the other requests and
// races in both directions. A trigger is evaluated per statement and is
// strictly sequential.

// Keep the denormalized counters on ut_events in sync with the actual
// subscription records (the legacy Nuxt API computed them per request).
onRecordAfterCreateSuccess(e => {
  const eventId = e.record.getString('event')
  const event = e.app.findRecordById('ut_events', eventId)
  event.set(
    'subscription_count',
    e.app.countRecords(
      'ut_subscriptions',
      $dbx.hashExp({ event: eventId, is_event_admin: false }),
    ),
  )
  event.set(
    'staff_count',
    e.app.countRecords(
      'ut_subscriptions',
      $dbx.hashExp({ event: eventId, is_event_admin: true }),
    ),
  )
  e.app.save(event)
  e.next()
}, 'ut_subscriptions')

onRecordAfterDeleteSuccess(e => {
  const eventId = e.record.getString('event')
  const event = e.app.findRecordById('ut_events', eventId)
  event.set(
    'subscription_count',
    e.app.countRecords(
      'ut_subscriptions',
      $dbx.hashExp({ event: eventId, is_event_admin: false }),
    ),
  )
  event.set(
    'staff_count',
    e.app.countRecords(
      'ut_subscriptions',
      $dbx.hashExp({ event: eventId, is_event_admin: true }),
    ),
  )
  e.app.save(event)
  e.next()
}, 'ut_subscriptions')
