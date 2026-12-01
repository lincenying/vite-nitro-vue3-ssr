import { defineEventHandler, getQuery } from 'h3'
import Mock from 'mockjs'
import { getRandomValue } from '~server/utils'
import { imgUrl } from '~server/utils/img'
import { buildPageMeta, parsePaging } from '~server/utils/page'

export default defineEventHandler(async (event) => {
    const { page, pageSize } = parsePaging(getQuery(event))
    const total = 100
    const start = (page - 1) * pageSize
    const template = {
        list: Array.from({ length: Math.min(pageSize, Math.max(total - start, 0)) }, (_, index) => ({
            id: start + index + 1,
            imgUrl: getRandomValue(imgUrl),
            title: '@ctitle(7, 20)',
            date: '@date("yyyy-MM-dd")',
            intro: '@cparagraph(10, 15)',
        })),
        ...buildPageMeta(total, page, pageSize),
    }
    const data = Mock.mock(template)
    return {
        code: 200,
        message: 'ok',
        data,
    }
})
