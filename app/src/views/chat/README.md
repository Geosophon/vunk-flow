# 使用 SSTIDP 接口，开发 AI 聊天应用

## 相关链接

+ 平台地址: https://llm.geosophon.com/ui/login

+ 组件库: https://eralchen.github.io/vunk-plus/zh-CN/component/chat-independent

+ API DOC: https://llm.geosophon.com/doc/chat

+ API: https://llm.geosophon.com/api

## 开发服务配置

### 环境变量

```env
VITE_BASE_API="/api"
```

### Vite 配置

```ts
// vite.config.ts
export default defineConfig({
  server: {
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: 'https://llm.geosophon.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
      },
    },
  },
})
```

### API INIT

```ts
restFetch.baseURL = import.meta.env.VITE_BASE_API
```

### 获取 API Key 和 AppID

智能体 => 详情(概览) => API Key => 创建
智能体 => 详情(概览) => Base URL

```env
VITE_SSTIDP_KEY="application-d0ab9bdba7918ae51d032f26d7d36c2f"
VITE_SSTIDP_APPID="be697678-6dd4-11f0-8086-3604b088b4d2"
```

```ts
// typings\app.d.ts
interface ImportMetaEnv {
  VITE_SSTIDP_KEY: string
  VITE_SSTIDP_APPID: string
}
```

## Chat 的逻辑抽象

https://x.ant.design/components/use-x-chat-cn

```ts
// Chat messages
const { onRequest, messages } = useXChat()
```

```mermaid
sequenceDiagram
    U->>Sender: 输入+发送
    Sender->>useXChat: onRequest(msg)
    useXChat->>useXAgent: agent.request
    useXAgent-->>useXChat: success / error
    useXChat-->>Bubble.List: messages 更新
    Bubble.List-->>U: 显示气泡
```

**提供 `request` 方法**

## API 接口

API DOC: https://llm.geosophon.com/doc/chat

app\src\api\sstidp\index.ts

### /application/chat_message/{chat_id}

### /application/{application_id}/chat/open

## 组件依赖

```package.json
{
  "dependencies": {
    "@vunk/plus": "^1.6.9",
    "vue-element-plus-x": "^1.3.1",
    "ant-design-x-vue": "^1.2.9"
  }
}
```

```ts
import '@vunk/plus/index.css'
```

## AgentChatProvider

https://eralchen.github.io/vunk-plus/zh-CN/component/agent-chat-provider

app\src\components\AgentChatProvider.vue
