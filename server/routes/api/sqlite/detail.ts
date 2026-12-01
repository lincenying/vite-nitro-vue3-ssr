import type { User } from '~server/types'
import { defineEventHandler, getQuery } from 'h3'
import { useDatabase } from 'nitropack/runtime'

export default defineEventHandler(async (event) => {
    const id = getQuery(event).id

    if ((typeof id !== 'string' && typeof id !== 'number') || id === '') {
        return {
            code: 400,
            message: 'Invalid user id',
            data: null,
        }
    }

    const db = useDatabase()
    const data = await db.prepare('SELECT * FROM users WHERE id = ?').get(id) as User | undefined

    if (!data) {
        return {
            code: 404,
            message: '用户不存在',
            data: null,
        }
    }

    return {
        code: 200,
        message: 'ok',
        data,
    }
})
