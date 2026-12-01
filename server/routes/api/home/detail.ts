import { defineEventHandler, getQuery } from 'h3'
import Mock from 'mockjs'
import { getRandomValue } from '~server/utils'
import { imgUrl } from '~server/utils/img'

export default defineEventHandler(async (event) => {
    const { id } = getQuery<{ id: string }>(event)
    const template = {
        id,
        imgUrl: getRandomValue(imgUrl),
        title: '@ctitle(7, 20)',
        date: '@date("yyyy-MM-dd")',
        category: '@ctitle(3, 5)',
        category_id: '@integer(1, 1000)',
        tag: ['@ctitle(2, 4)', '@ctitle(2, 4)'],
        author: '@cname',
        intro: '@cparagraph(10, 15)',
        content: '<p>@cparagraph(10, 15)</p><p>@cparagraph(10, 15)</p><p>@cparagraph(10, 15)</p><p>@cparagraph(10, 15)</p><p>@cparagraph(10, 15)</p>',
        views: '@integer(100, 1000)',
    }
    const data = Mock.mock(template)
    return {
        code: 200,
        message: 'ok',
        data,
    }
})
