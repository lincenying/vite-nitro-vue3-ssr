import { defineEventHandler, deleteCookie } from 'h3'
import { AUTH_COOKIE_NAME, authCookieOptions } from '~server/utils/auth-cookie'

export default defineEventHandler((event) => {
    deleteCookie(event, AUTH_COOKIE_NAME, { path: authCookieOptions.path })
    return {
        code: 200,
        data: null,
        message: 'success',
    }
})
