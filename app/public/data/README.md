# app/public/data

静态示例数据。

## platforms.json

平台地址列表，供本地调试时切换后端使用。本仓库只保留通用占位：

- `localhost` / `platform.example.com` 等示例地址
- 真实部署地址不入库：内部主机名、内网 IP、生产域名、带端口的内网服务一律不提交
- 各环境差异请通过 `.env.*` 或部署侧覆盖，不要改回本文件
