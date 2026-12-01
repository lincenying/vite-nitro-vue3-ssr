import type { Article } from '~server/types'
import { defineEventHandler } from 'h3'
import { useDatabase } from 'nitropack/runtime'

export default defineEventHandler(async (_event) => {
    const db = useDatabase('sqlite3')
    const data = await db.prepare(`SELECT * FROM articles order by views desc LIMIT 4 OFFSET 0`).all() as Article[]

    return {
        code: 200,
        message: 'ok',
        data,
    }
})
