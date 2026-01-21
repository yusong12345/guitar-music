/* module.exports = (query, request) => {
  const data = {}
  return request('POST', `https://music.163.com/api/nuser/account/get`, data, {
    crypto: 'weapi',
    cookie: query.cookie,
    proxy: query.proxy,
    realIP: query.realIP,
  })
} */

module.exports = (query, request) => {
  const data = {}
  return {
    status: 200,
    body: {
      code: 200,
      token: 'a7852bfa49c3bdea0f4564630e66',
      profile: {
        userId: '1234567890',
        nickname: 'test01',
        avatarUrl:
          'https://www.nankai.edu.cn/_upload/article/images/77/1f/a7852bfa49c3bdea0f4564630e66/c658ec37-5315-4c7c-b5d5-aee3e3e570d3_d.jpg',
        signature: '我是一个测试用户',
        level: 1,
        listenSongs: 100,
        gender: 1,
        birthday: 1716000000000,
      },
      account: {
        userId: '1234567890',
      },
    },
    cookie: [],
  }
}
