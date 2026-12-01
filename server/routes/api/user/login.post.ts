import { defineEventHandler, readBody, setCookie } from 'h3'
import { getMockUsers } from '~server/utils/users'

export default defineEventHandler(async (event) => {
    const body = await readBody<{ name?: string, password?: string }>(event)
    const user = getMockUsers().find((item) => {
        return body.name === item.name && body.password === item.password
    })

    if (user) {
        setCookie(event, 'token', user.token, { maxAge: 60 * 60 * 24 * 7 })
        const { password: _password, ...safeUser } = user
        return {
            code: 200,
            data: safeUser,
            message: 'success',
        }
    }

    return {
        code: 401,
        data: null,
        message: '用户名或密码错误',
    }
})
