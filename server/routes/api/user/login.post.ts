import { defineEventHandler, readBody, setCookie } from 'h3'
import { AUTH_COOKIE_NAME, authCookieOptions } from '~server/utils/auth-cookie'
import { getMockUsers, toPublicUser } from '~server/utils/users'

export default defineEventHandler(async (event) => {
    const body = await readBody<{ name?: string, password?: string }>(event)
    const user = getMockUsers().find((item) => {
        return body?.name === item.name && body?.password === item.password
    })

    if (user) {
        setCookie(event, AUTH_COOKIE_NAME, user.token, authCookieOptions)
        return {
            code: 200,
            data: toPublicUser(user),
            message: 'success',
        }
    }

    return {
        code: 401,
        data: null,
        message: '用户名或密码错误',
    }
})
