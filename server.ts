import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { days, rule, spaces, times } from './src/model.ts'

mkdirSync('.data', { recursive: true })
const db = new DatabaseSync('.data/ozim.sqlite')
db.exec(`CREATE TABLE IF NOT EXISTS bookings(
 id TEXT PRIMARY KEY, session TEXT NOT NULL, space TEXT NOT NULL, goal TEXT NOT NULL,
 age INTEGER NOT NULL, day TEXT NOT NULL, time TEXT NOT NULL, status TEXT NOT NULL);
 CREATE UNIQUE INDEX IF NOT EXISTS slot ON bookings(session,space,day,time)
 WHERE status IN ('approved','pending');`)

// Each guest has a private demo containing both the visitor and the venue views.
export async function api(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  const fail = (code: number) => {
    res.statusCode = code
    res.end('{}')
  }
  const session = req.headers.cookie?.match(/(?:^|; )ozim=([a-f0-9-]{36})(?:;|$)/)?.[1] || randomUUID()
  res.setHeader(
    'Set-Cookie',
    'ozim=' + session + '; HttpOnly; Path=/api; SameSite=Strict; Max-Age=2592000',
  )
  if (req.url != '/requests') return fail(404)
  try {
    if (req.method !== 'GET') {
      if (
        req.headers['content-type'] !== 'application/json' ||
        req.headers['sec-fetch-site'] === 'cross-site'
      )
        return fail(403)
      let raw = ''
      req.setEncoding('utf8')
      for await (const part of req) {
        raw += part
        if (raw.length > 2048) return fail(413)
      }
      const { space, goal, age, day, time, id, status, accepted } = JSON.parse(raw)
      if (req.method === 'POST') {
        const found = spaces.find((s) => s.id === space)
        if (
          !found ||
          ![15, 16, 17].includes(age) ||
          !times.includes(time) ||
          !days().includes(day) ||
          typeof goal !== 'string' ||
          !goal.trim() ||
          goal.length > 140 ||
          (rule(found, age) !== 0 && accepted !== true)
        )
          return fail(400)
        const result = db
          .prepare("INSERT OR IGNORE INTO bookings VALUES(?,?,?,?,?,?,?,'pending')")
          .run(randomUUID(), session, space, goal.trim(), age, day, time)
        if (!result.changes) return fail(409)
      } else if (req.method === 'PATCH') {
        if (!['approved', 'declined', 'cancelled'].includes(status) || typeof id !== 'string')
          return fail(400)
        const result = db
          .prepare(
            "UPDATE bookings SET status=? WHERE session=? AND id=? AND (status='pending' OR (status='approved' AND ?='cancelled'))",
          )
          .run(status, session, id, status)
        if (!result.changes) return fail(409)
      } else return fail(405)
    }
    res.end(
      JSON.stringify(
        db
          .prepare(
            'SELECT id,space,goal,age,day,time,status FROM bookings WHERE session=? ORDER BY rowid DESC',
          )
          .all(session),
      ),
    )
  } catch (error) {
    fail(error instanceof SyntaxError ? 400 : 500)
  }
}
