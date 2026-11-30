import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  isStatusXid,
  sessionStatusFromXids,
} from '../../src/utils/sessionStatus.ts'

// The PocketBase subscription guard has its own CommonJS copy of the rule. The
// package is ESM, so evaluate the file the way PocketBase's require() does.
const loadHookModule = (path: string) => {
  const module = { exports: {} as Record<string, any> }
  new Function('module', readFileSync(new URL(path, import.meta.url), 'utf8'))(
    module,
  )
  return module.exports
}
const hook = loadHookModule('../../pb/pb_hooks/session_status.js')

const cases: {
  xids: (string | undefined)[]
  paused: string | null
  cancelled: string | null
}[] = [
  { xids: [], paused: null, cancelled: null },
  { xids: ['yoga', undefined], paused: null, cancelled: null },
  { xids: ['yoga', 'break:summer'], paused: 'summer', cancelled: null },
  { xids: ['cancelled:rain', 'running'], paused: null, cancelled: 'rain' },
  {
    xids: ['break:summer', 'cancelled:rain'],
    paused: 'summer',
    cancelled: 'rain',
  },
  {
    xids: ['summer-break', 'not-cancelled:rain'],
    paused: null,
    cancelled: null,
  },
]

for (const { xids, paused, cancelled } of cases) {
  test(`status of [${xids.join(', ')}]`, () => {
    assert.deepEqual(sessionStatusFromXids(xids), { paused, cancelled })
    assert.deepEqual(hook.sessionStatusFromXids(xids), { paused, cancelled })
  })
}

test('status types are recognised as such', () => {
  assert.equal(isStatusXid('break:summer'), true)
  assert.equal(isStatusXid('cancelled:rain'), true)
  assert.equal(isStatusXid('yoga'), false)
  assert.equal(isStatusXid(undefined), false)
})
