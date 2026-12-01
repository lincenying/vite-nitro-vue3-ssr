import { breakpoints, webConfig } from '@lincy/unocss-base-config'

// on-demand 会按用到的工具注入 --un-translate-* 等初始值。关掉后 transform 因变量未定义整段失效
const baseConfig = webConfig('wind3', { preflight: 'on-demand' })

export default {
    ...baseConfig,
    safelist: [
        ...(baseConfig.safelist || []),
        ...Array.from({ length: 10 }, (_, i) => `i-fad-digital${i}`),
    ],
    theme: {
        breakpoints: {
            ...breakpoints,
            m1360: '1360.1px',
        },
    },
}
