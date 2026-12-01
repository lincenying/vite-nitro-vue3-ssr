import { defineEventHandler, deleteCookie } from 'h3'

export default defineEventHandler((event) => {
    deleteCookie(event, 'token')
    return {
        code: 200,
        data: null,
        message: 'success',
    }
})
