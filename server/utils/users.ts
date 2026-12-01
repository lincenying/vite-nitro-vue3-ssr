import type { UserListType } from '~server/types'

/**
 * 获取模拟用户列表
 */
export function getMockUsers(): UserListType[] {
    return [{
        id: '1',
        name: 'admin',
        nickName: 'admin',
        role: '系统管理员',
        password: '123456',
        isAdmin: 1,
        token: 'admin',
        info: {
            name: '系统管理员',
        },
    }, {
        id: '2',
        name: 'editor',
        nickName: 'editor',
        role: '编辑人员',
        password: '123456',
        isAdmin: 0,
        token: 'editor',
        info: {
            name: '编辑人员',
        },
    }, {
        id: '3',
        name: 'test',
        nickName: 'test',
        role: '测试人员',
        password: '123456',
        isAdmin: 0,
        token: 'test',
        info: {
            name: '测试人员',
        },
    }]
}

/**
 * 根据 token 查找用户，并去掉 password 字段
 */
export function findUserByToken(token?: string | null) {
    if (!token)
        return null
    const user = getMockUsers().find(item => item.token === token)
    if (!user)
        return null
    const { password: _password, ...safeUser } = user
    return safeUser
}
