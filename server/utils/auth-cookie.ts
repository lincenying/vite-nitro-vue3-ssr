/** 登录态 Cookie 名称 */
export const AUTH_COOKIE_NAME = 'token'

/** 登录态 Cookie：仅服务端读写，前端不接触 token */
export const authCookieOptions = {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
}
