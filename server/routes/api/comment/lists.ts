import { defineEventHandler, getQuery } from 'h3'
import Mock from 'mockjs'
import { getRandomNumber } from '~server/utils'
import { buildPageMeta, parsePaging } from '~server/utils/page'

export default defineEventHandler(async (event) => {
    const { page, pageSize } = parsePaging(getQuery(event), 10)
    const total = 100
    const start = (page - 1) * pageSize
    const template = {
        list: Array.from({ length: Math.min(pageSize, Math.max(total - start, 0)) }, (_, index) => ({
            id: start + index + 1,
            article: start + index + 1,
            user: {
                name: '@cname',
                avatar: 'https://cravatar.cn/avatar/f7043d902c520089b324569ba690ea91?s=80&d=identicon&r=g',
            },
            date: '@date("yyyy-MM-dd HH:mm:ss")',
            content: '@cparagraph(1, 3)',
            children: Array.from({ length: getRandomNumber(0, 3) }, (_, sub_index) => ({
                id: sub_index + 1,
                article: sub_index + 1,
                user: {
                    name: '@cname',
                    avatar: 'https://cravatar.cn/avatar/f7043d902c520089b324569ba690ea91?s=80&d=identicon&r=g',
                },
                date: '@date("yyyy-MM-dd HH:mm:ss")',
                content: '@cparagraph(1, 3)',
            })),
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
