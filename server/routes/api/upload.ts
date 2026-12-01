import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { defineEventHandler, readMultipartFormData } from 'h3'

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024

/**
 * 去掉路径片段，只保留安全文件名
 */
function sanitizeFilename(filename: string) {
    const base = path.basename(filename).replace(/[^\w.\-\u4E00-\u9FA5]/g, '_')
    if (!base || base === '.' || base === '..') {
        return ''
    }
    return base
}

export default defineEventHandler(async (event) => {
    const files = await readMultipartFormData(event)

    if (!files?.length || !files[0]?.data?.length) {
        return {
            code: 400,
            data: null,
            message: '上传文件不存在',
        }
    }

    const file = files[0]
    if (file.data.length > MAX_UPLOAD_SIZE) {
        return {
            code: 400,
            data: null,
            message: '文件不能超过 5MB',
        }
    }

    const safeName = sanitizeFilename(file.filename || 'file')
    if (!safeName) {
        return {
            code: 400,
            data: null,
            message: '文件名不合法',
        }
    }

    const dir = '/public/upload'
    const dirPath = path.join(process.cwd(), dir)
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true })
    }
    const filename = `${Date.now()}-${safeName}`
    const filepath = path.join(dirPath, filename)
    fs.writeFileSync(filepath, file.data)

    return {
        code: 200,
        data: {
            url: `/upload/${filename}`,
        },
        message: '上传成功',
    }
})
