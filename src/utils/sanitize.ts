import DOMPurify from 'dompurify'

/**
 * 对 HTML 内容进行 XSS 消毒
 */
export function sanitizeHtml(html: string): string {
    if (!html) {
        return ''
    }
    if (typeof window === 'undefined') {
        return html
            // eslint-disable-next-line regexp/no-super-linear-backtracking
            .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
            .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
            .replace(/\son\w+\s*=\s*[^\s>]+/gi, '')
            .replace(/javascript:/gi, '')
    }
    return DOMPurify.sanitize(html)
}
