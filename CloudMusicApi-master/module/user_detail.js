// 用户详情

/* module.exports = (query, request) => {
  return request(
    'POST',
    `https://music.163.com/weapi/v1/user/detail/${query.uid}`,
    {},
    {
      crypto: 'weapi',
      cookie: query.cookie,
      proxy: query.proxy,
      realIP: query.realIP,
    },
  )
} */

module.exports = (query, request) => {
  let data = {}

  if (query.uid == '1234567890' || query.uid == undefined) {
    data = {
      code: 200,
      userId: '1234567890',
      profile: {
        followed: false,
        province: 120000,
        eventCount: 10,
        follows: 3,
        followeds: 2,
        city: 120000,
        nickname: 'test01',
        avatarUrl:
          'https://www.nankai.edu.cn/_upload/article/images/77/1f/a7852bfa49c3bdea0f4564630e66/c658ec37-5315-4c7c-b5d5-aee3e3e570d3_d.jpg',
        signature: '我是一个测试用户',
        gender: 1,
        birthday: 1716000000000,
      },
      level: 1,
      listenSongs: 1000,
      createSongs: 1000,
      collectCount: 1000,
    }
  }

  return {
    status: 200,
    body: {
      ...data,
    },
    cookie: query.cookie,
  }
}
