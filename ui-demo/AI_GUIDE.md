# AI Vue Element - 学习指南

## 📦 安装的依赖

本项目已安装以下与 AI 相关的库：

- **ai-vue-element**: AI 应用的 Vue 3 组件库
- **axios**: HTTP 客户端，用于与 AI API 交互
- **element-plus**: UI 组件库
- **vue-router**: 路由管理
- **vue**: Vue 3 框架

## 🚀 项目结构

```
src/
├── views/
│   ├── ChatDemo.vue        # 简单对话演示
│   ├── AIChat.vue          # 高级 AI 对话系统
│   ├── Home.vue
│   └── About.vue
├── router/
│   └── index.ts            # 路由配置
├── App.vue                 # 主应用组件
└── main.ts
```

## 💬 对话页面说明

### 1. ChatDemo.vue - 简单对话演示
- **位置**: `/chat`
- **功能**:
  - 基础的消息发送和接收
  - 时间戳显示
  - 清空对话功能
  - 支持 Ctrl+Enter 快速发送

**使用示例**:
```javascript
// 添加消息
messages.value.push({
  role: 'user',
  content: userMessage,
  timestamp: new Date()
})

// 生成 AI 响应
const aiResponse = generateAIResponse(userMessage)
```

### 2. AIChat.vue - 高级 AI 对话系统
- **位置**: `/ai-chat`
- **功能**:
  - 多标签页面（对话、设置、帮助）
  - 快速回复建议
  - AI 模型选择
  - 温度参数调整
  - 系统提示词自定义
  - 用户头像显示
  - 加载动画

**关键特性**:
```typescript
// 设置对象
interface Settings {
  model: string           // AI 模型选择
  temperature: number     // 生成温度（0-1）
  systemPrompt: string    // 系统提示词
}

// 消息结构
interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}
```

## 🔌 集成真实 AI API

要集成真实的 AI API（如 OpenAI），请按以下步骤：

### 1. 安装 OpenAI 库
```bash
npm install openai
```

### 2. 创建 API 服务
```typescript
// src/services/openai.ts
import { Configuration, OpenAIApi } from 'openai'

const openai = new OpenAIApi(
  new Configuration({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY
  })
)

export async function chatWithAI(messages: Message[]) {
  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: messages.map(m => ({
      role: m.role,
      content: m.content
    }))
  })
  return response.data.choices[0].message.content
}
```

### 3. 修改组件调用
```typescript
import { chatWithAI } from '@/services/openai'

const sendMessage = async () => {
  // ... 添加用户消息 ...
  
  try {
    const aiResponse = await chatWithAI(messages.value)
    messages.value.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date()
    })
  } catch (error) {
    ElMessage.error('API 调用失败')
  }
}
```

### 4. 配置环境变量
创建 `.env.local` 文件：
```
VITE_OPENAI_API_KEY=your-api-key-here
```

## 🎨 样式自定义

### 修改主题颜色
在 `AIChat.vue` 或 `ChatDemo.vue` 中修改：
```scss
// 背景渐变
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)

// 消息气泡颜色
.user .message-text {
  background-color: #409eff  // 用户消息颜色
}

.assistant .message-text {
  background-color: #ffffff  // AI 消息颜色
}
```

## 📚 ai-vue-element 学习资源

### 主要组件
- `AiChat`: 智能对话组件
- `AiInput`: AI 输入组件
- `AiMessage`: 消息组件
- `AiLoading`: 加载组件

### 常用属性
```vue
<template>
  <AiChat
    :messages="messages"
    :loading="loading"
    @send="handleSend"
    @clear="handleClear"
  />
</template>
```

## 🔧 快速开发技巧

### 1. 快速回复
```typescript
const quickReplies = [
  '你能帮我编写代码吗？',
  '什么是 AI？',
  '推荐一本书'
]
```

### 2. 消息格式化
```typescript
const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('zh-CN')
}
```

### 3. 自动滚动
```typescript
const scrollToBottom = () => {
  nextTick(() => {
    const container = document.querySelector('.messages-container')
    container.scrollTop = container.scrollHeight
  })
}
```

## 🚀 运行项目

```bash
# 启动开发服务器
npm run dev

# 生产环构建
npm run build

# 预览生产构建
npm run serve
```

## 📝 示例 - 完整的对话流程

```typescript
// 1. 用户输入消息
const userMessage = "什么是机器学习？"

// 2. 添加到消息列表
messages.value.push({
  role: 'user',
  content: userMessage,
  timestamp: new Date()
})

// 3. 调用 AI API（或本地函数）
const aiResponse = await callAI(userMessage)

// 4. 添加 AI 响应
messages.value.push({
  role: 'assistant',
  content: aiResponse,
  timestamp: new Date()
})

// 5. 自动滚动到底部
scrollToBottom()
```

## 🎯 下一步学习方向

1. **集成真实 AI API**: 学习如何调用 OpenAI/Claude API
2. **数据持久化**: 使用 LocalStorage 或数据库保存对话
3. **用户认证**: 添加用户登录和数据隐私保护
4. **高级功能**: 文件上传、语音输入、代码高亮等

## 📞 获取帮助

如有问题，请参考：
- [Element Plus 文档](https://element-plus.org)
- [Vue 3 文档](https://vuejs.org)
- [ai-vue-element 文档](https://github.com/ai-vue-element)

---

祝你学习愉快！🎉
