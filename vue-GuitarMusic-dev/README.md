# vue-GuitarMusic-dev

## 环境要求

- Node.js：建议 14.x / 16.x（该项目基于 Vue CLI 4.x）
- npm：6.x+（或使用 yarn）

## 安装依赖

在项目根目录（本仓库目录）执行：

```bash
npm install
```

如果你网络较慢，可自行配置 npm 镜像后再安装。

## 本地开发启动

```bash
npm run serve
```

启动成功后，终端会输出本地访问地址（通常为 `http://localhost:8080/`）。

## 构建打包

```bash
npm run build
```

打包产物默认输出到 `dist/` 目录。

## 代码检查

```bash
npm run lint
```

## 常见问题

- 如果依赖安装报错或启动异常：
  - 尝试删除 `node_modules/` 与锁文件（`package-lock.json` 或 `yarn.lock`）后重新执行 `npm install`
  - 确认 Node 版本与 Vue CLI 4.x 兼容（建议使用 Node 14/16）
