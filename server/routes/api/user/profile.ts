import { defineEventHandler, getCookie } from 'h3'
import { findUserByToken } from '~server/utils/users'

export default defineEventHandler((event) => {
    const token = getCookie(event, 'token')
    const user = findUserByToken(token)

    if (!user) {
        return {
            code: 401,
            data: null,
            message: '未登录或登录已过期',
        }
    }

    return {
        code: 200,
        data: user,
        message: 'success',
    }
})
