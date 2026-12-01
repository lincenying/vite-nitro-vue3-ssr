import { defineEventHandler, getQuery, setCookie } from 'h3'
import Mock from 'mockjs'
import { getRandomValue } from '~server/utils'
import { imgUrl } from '~server/utils/img'
import { buildPageMeta, HOME_CATEGORY_COUNT, parsePaging } from '~server/utils/page'

export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const { page, pageSize } = parsePaging(query)
    const categoryRaw = Array.isArray(query.category) ? query.category[0] : query.category
    const category = categoryRaw ? Number(categoryRaw) : undefined
    const totalAll = 100

    const matchedIds: number[] = []
    for (let id = 1; id <= totalAll; id++) {
        const itemCategory = ((id - 1) % HOME_CATEGORY_COUNT) + 1
        if (!category || itemCategory === category) {
            matchedIds.push(id)
        }
    }

    const start = (page - 1) * pageSize
    const pageIds = matchedIds.slice(start, start + pageSize)
    const template = {
        list: pageIds.map(id => ({
            id,
            category: ((id - 1) % HOME_CATEGORY_COUNT) + 1,
            imgUrl: getRandomValue(imgUrl),
            title: '@ctitle(7, 20)',
            date: '@date("yyyy-MM-dd")',
            tag: Array.from({ length: 3 }).fill('@cword(3, 5)'),
        })),
        ...buildPageMeta(matchedIds.length, page, pageSize),
    }
    const data = Mock.mock(template)
    setCookie(event, 'productlist', `${Date.now()}`, { maxAge: 60 * 60 * 24 * 7 })
    return {
        code: 200,
        message: 'ok',
        data,
    }
})
