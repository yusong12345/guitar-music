# CloudMusicApi-master

## 环境要求

- Node.js：建议 14.x / 16.x+（项目 `engines` 为 `>=12`）
- npm：6.x+（或使用 yarn）

## 安装依赖

在项目根目录执行：

```bash
npm install
```

## 本地启动（生产模式）

```bash
npm run start
```

默认会在终端输出服务监听端口；如果项目支持环境变量配置端口，请按实际情况设置（如 `PORT`）。

## 本地启动（开发模式，自动重启）

```bash
npm run dev
```

该命令使用 `nodemon` 监听文件变动并自动重启服务。

## 代码检查

```bash
npm run lint
```

自动修复：

```bash
npm run lint-fix
```

## 运行测试

```bash
npm test
```

## Vercel 部署（可选）

仓库包含 `vercel.json`，使用 `index.js` 作为入口（内部 `require('./app.js')`）。

- 在 Vercel 创建新项目并导入该仓库
- Framework 选择 `Other`
- Build Command 可留空
- Output Directory 留空

部署后即可通过 Vercel 提供的域名访问接口。
