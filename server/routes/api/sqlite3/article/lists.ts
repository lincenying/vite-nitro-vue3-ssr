import type { Article } from '~server/types'
import { defineEventHandler, getQuery } from 'h3'
import { useDatabase } from 'nitropack/runtime'
import { buildPageMeta, parsePaging } from '~server/utils/page'

export default defineEventHandler(async (event) => {
    const db = useDatabase('sqlite3')
    const { page, pageSize, offset } = parsePaging(getQuery(event))

    const data = await db.prepare('SELECT * FROM articles ORDER BY id DESC LIMIT ? OFFSET ?').all(pageSize, offset) as Article[]
    const totalRow = await db.prepare('SELECT COUNT(*) as total FROM articles').get() as { total: number } | undefined
    const total = Number(totalRow?.total || 0)

    return {
        code: 200,
        message: 'ok',
        data: {
            list: data,
            ...buildPageMeta(total, page, pageSize),
        },
    }
})
