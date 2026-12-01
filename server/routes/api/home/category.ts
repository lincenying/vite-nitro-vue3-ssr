import { defineEventHandler, setCookie } from 'h3'
import Mock from 'mockjs'
import { HOME_CATEGORY_COUNT } from '~server/utils/page'

export default defineEventHandler(async (event) => {
    setCookie(event, 'category', `${Date.now()}`, { maxAge: 60 * 60 * 24 * 7 })
    return {
        code: 200,
        message: 'ok',
        data: Mock.mock(Array.from({ length: HOME_CATEGORY_COUNT }, (_, index) => ({
            id: index + 1,
            title: '@cword(3, 5)',
        }))),
    }
})
