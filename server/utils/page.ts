/** 首页产品分类数量，与 category 接口保持一致 */
export const HOME_CATEGORY_COUNT = 6

/**
 * 将查询参数规范为正整数，并限制上限
 */
export function parsePositiveInt(value: unknown, fallback: number, max: number): number {
    const raw = Array.isArray(value) ? value[0] : value
    const num = Number(raw)
    if (!Number.isFinite(num) || num < 1) {
        return fallback
    }
    return Math.min(Math.floor(num), max)
}

/**
 * 解析分页参数。pageSize 上限 100，避免超大查询占满内存或拼进 SQL
 */
export function parsePaging(query: { page?: unknown, pageSize?: unknown }, defaultPageSize = 12) {
    const page = parsePositiveInt(query.page, 1, 10_000)
    const pageSize = parsePositiveInt(query.pageSize, defaultPageSize, 100)
    const offset = (page - 1) * pageSize
    return { page, pageSize, offset }
}

/**
 * 根据总数生成统一的分页字段
 */
export function buildPageMeta(total: number, page: number, pageSize: number) {
    const offset = (page - 1) * pageSize
    return {
        total,
        pageSize,
        currPage: page,
        hasPrev: page > 1 ? 1 : 0,
        hasNext: offset + pageSize < total ? 1 : 0,
        totalPage: Math.max(1, Math.ceil(total / pageSize)),
    }
}
