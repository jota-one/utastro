/// <reference path="../pb_data/types.d.ts" />

// Paused and cancelled sessions are flagged by an event type (`break:*`,
// `cancelled:*`), as in the legacy app, not by `progress`. Drop the two unused
// values so the status cannot say something the types do not.

const setValues = (app, values) => {
  const events = app.findCollectionByNameOrId('ut_events')
  events.fields.getByName('progress').values = values
  app.save(events)
}

migrate(
  app => {
    const used = app.countRecords('ut_events', $dbx.in('progress', 'paused', 'cancelled'))
    if (used > 0) {
      throw new Error(`${used} ut_events still use progress paused/cancelled`)
    }
    setValues(app, ['over', 'open', 'running'])
  },
  app => {
    setValues(app, ['over', 'open', 'running', 'paused', 'cancelled'])
  },
)
