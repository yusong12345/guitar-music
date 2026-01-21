// 每日推荐歌单

/* module.exports = (query, request) => {
  return request(
    'POST',
    `https://music.163.com/weapi/v1/discovery/recommend/resource`,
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
  return {
    status: 200,
    body: {
      code: 200,
      hasTaste: false,
      category: 0,
      result: [
        {
          id: 2411629173,
          type: 0,
          name: '温柔英文歌-睡觉专用',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/kekg-DZw8y88nwhV8DUm8Q==/109951163540109251.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1767059523194,
          playCount: 43978400,
          trackCount: 371,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 2237551001,
          type: 0,
          name: '粤语传世经典，怀旧是人的本能',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/PsONIoIzCJ-9gPCAeq9ahw==/19115009649498152.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1744691222213,
          playCount: 148437168,
          trackCount: 211,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 367649303,
          type: 0,
          name: '【B.G.M.】游戏必备战歌',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/mqTKX_-Llqif4oFJkfWpRw==/109951164206445553.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1754820099160,
          playCount: 41079768,
          trackCount: 120,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 893153237,
          type: 0,
          name: '粤 语男声：我爱你依旧如初不曾改变',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/Xd6h-xOoPj2yTUuQXOhyCQ==/18612532836990988.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1738758187442,
          playCount: 29851102,
          trackCount: 100,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 548626796,
          type: 0,
          name: '重温旧梦 电影里的深情告白',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/HJ33z38SWj4ZGjGl6hheSQ==/18678503534940630.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1510029263606,
          playCount: 25382128,
          trackCount: 51,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 2084738832,
          type: 0,
          name: '赶走阴霾 来一首欢快的欧美小调',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/o9A-kJtQuHsLSNrKVOqEhQ==/18890709277132382.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1517579410708,
          playCount: 37240332,
          trackCount: 100,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 6923550068,
          type: 0,
          name: '0.8x哭完了吗 哭完了挂了',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/3DMKf25Gs_86P3m3TYD7Pg==/109951169063396093.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1732082694356,
          playCount: 30699350,
          trackCount: 117,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 102760137,
          type: 0,
          name: '100首刷题纯音乐|喧嚣中找寻宁静的片刻',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/Inhm4Ax4D3SD1m9i74oowg==/7942872000800668.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1742539003375,
          playCount: 81178936,
          trackCount: 100,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 130788961,
          type: 0,
          name: '【怀疑耳机坏了系列】耳机你对耳朵做了什么',
          copywriter: '',
          picUrl:
            'https://p1.music.126.net/np88MU-d3uL8iP1P0R4Tsw==/109951166685344262.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1449426522313,
          playCount: 33067564,
          trackCount: 47,
          highQuality: false,
          alg: 'alg_high_quality',
        },
        {
          id: 919620061,
          type: 0,
          name: '你总要一个人，经历些难捱的日子。',
          'copywriter   ': '',
          picUrl:
            'https://p1.music.126.net/omxC-mmwgGHbacIVBZYNkA==/109951163028873411.jpg',
          canDislike: true,
          trackNumberUpdateTime: 1745424026046,
          playCount: 46075016,
          trackCount: 123,
          highQuality: false,
          alg: 'alg_high_quality',
        },
      ],
    },
  }
}
