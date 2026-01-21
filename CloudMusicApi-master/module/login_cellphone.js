// 手机登录

const crypto = require('crypto')

module.exports = async (query, request) => {
  query.cookie.os = 'pc'
  const data = {
    phone: query.phone,
    countrycode: query.countrycode || '86',
    captcha: query.captcha,
    [query.captcha ? 'captcha' : 'password']: query.captcha
      ? query.captcha
      : query.md5_password ||
        crypto.createHash('md5').update(query.password).digest('hex'),
    rememberLogin: 'true',
  }
  // let result = await request(
  //   'POST',
  //   `https://music.163.com/weapi/login/cellphone`,
  //   data,
  //   {
  //     crypto: 'weapi',
  //     ua: 'pc',
  //     cookie: query.cookie,
  //     proxy: query.proxy,
  //     realIP: query.realIP,
  //   },
  // )

  let result = {
    status: 200,
    body: {
      msg: '登录成功',
      code: 200,
      message: '登录成功',
    },
    cookie: ['MUSIC_U=123123123; NETEASE_WDA_UID=123456;'], // cookie 应该是数组格式
  }

  if (result.body.code === 200) {
    result = {
      status: 200,
      body: {
        ...result.body,
        cookie: result.cookie.join(';'), // 现在可以正常调用 join 了
      },
      cookie: result.cookie,
    }
  }
  return result
}
