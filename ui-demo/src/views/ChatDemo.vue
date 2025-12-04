<template>
  <div class="chat-container">
    <el-card class="chat-card">
      <template #header>
        <div class="card-header">
          <span class="title">AI 对话演示</span>
          <el-button type="primary" size="small" @click="clearChat">清空对话</el-button>
        </div>
      </template>

      <!-- 消息列表 -->
      <div class="messages-wrapper">
        <div class="messages-list">
          <div
            v-for="(message, index) in messages"
            :key="index"
            :class="['message', message.role]"
          >
            <div class="message-avatar">
              <span>{{ message.role === 'user' ? '👤' : '🤖' }}</span>
            </div>
            <div class="message-content">
              <div class="message-text">{{ message.content }}</div>
              <div class="message-time">{{ formatTime(message.timestamp) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 输入框 -->
      <div class="input-wrapper">
        <el-input
          v-model="inputMessage"
          type="textarea"
          :rows="3"
          placeholder="输入你的问题..."
          @keydown.enter.ctrl="sendMessage"
        />
        <div class="button-group">
          <el-button
            type="primary"
            :loading="loading"
            @click="sendMessage"
          >
            {{ loading ? '思考中...' : '发送' }}
          </el-button>
          <el-button @click="resetInput">重置</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { nextTick, ref } from 'vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const messages = ref<Message[]>([
  {
    role: 'assistant',
    content: '你好！我是你的 AI 助手。有什么我可以帮助你的吗？',
    timestamp: new Date(),
  },
])

const inputMessage = ref('')
const loading = ref(false)

const sendMessage = async () => {
  if (!inputMessage.value.trim()) {
    ElMessage.warning('请输入消息')
    return
  }

  // 添加用户消息
  messages.value.push({
    role: 'user',
    content: inputMessage.value,
    timestamp: new Date(),
  })

  const userMessage = inputMessage.value
  inputMessage.value = ''
  loading.value = true

  try {
    // 模拟 AI 响应
    // 如果你有真实的 API，可以替换这部分
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiResponse = generateAIResponse(userMessage)

    messages.value.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date(),
    })
  } catch (error) {
    ElMessage.error('发送消息失败')
    console.error('Error:', error)
  } finally {
    loading.value = false
    // 自动滚动到底部
    nextTick(() => {
      const messagesWrapper = document.querySelector('.messages-wrapper')
      if (messagesWrapper) {
        messagesWrapper.scrollTop = messagesWrapper.scrollHeight
      }
    })
  }
}

const generateAIResponse = (userMessage: string): string => {
  const responses: Record<string, string[]> = {
    hello: ['你好！很高兴见到你。', '嗨！有什么我可以帮助你的吗？'],
    help: [
      '我可以帮助你解答各种问题。',
      '我可以提供信息、回答问题、进行创意写作等。请告诉我你需要什么帮助。',
    ],
    name: [
      '我是一个 AI 助手，由 Vue 和 Element Plus 驱动。',
      '我是你的虚拟助手，可以帮助你完成各种任务。',
    ],
    weather: [
      '我无法获取实时天气信息，但你可以查看天气预报网站。',
      '抱歉，我不能提供实时天气数据，建议你查看专业的天气应用。',
    ],
    time: [
      `现在是 ${new Date().toLocaleString('zh-CN')}`,
      `当前时间：${new Date().toLocaleTimeString('zh-CN')}`,
    ],
  }

  const lowerMessage = userMessage.toLowerCase()

  for (const [key, responseList] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return responseList[Math.floor(Math.random() * responseList.length)]
    }
  }

  return `我理解你说的是："${userMessage}"。这是一个有趣的问题。我可以告诉你，我正在学习和进步。如果你有更具体的问题，我很乐意帮助！`
}

const clearChat = () => {
  messages.value = [
    {
      role: 'assistant',
      content: '对话已清空。你好！我是你的 AI 助手。有什么我可以帮助你的吗？',
      timestamp: new Date(),
    },
  ]
}

const resetInput = () => {
  inputMessage.value = ''
}

const formatTime = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}
</script>

<style lang="scss" scoped>
.chat-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  .chat-card {
    width: 100%;
    max-width: 800px;
    height: 80vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

    :deep(.el-card__header) {
      padding: 20px;
      border-bottom: 1px solid #ebeef5;

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .title {
          font-size: 20px;
          font-weight: bold;
          color: #333;
        }
      }
    }

    :deep(.el-card__body) {
      flex: 1;
      padding: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
  }

  .messages-wrapper {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #f9fafc;

    &::-webkit-scrollbar {
      width: 6px;

      &-thumb {
        background-color: #d0d0d0;
        border-radius: 3px;

        &:hover {
          background-color: #909399;
        }
      }
    }

    .messages-list {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .message {
        display: flex;
        gap: 10px;
        margin-bottom: 12px;

        &.user {
          justify-content: flex-end;

          .message-avatar {
            order: 2;
          }

          .message-content {
            order: 1;
          }
        }

        &.assistant {
          justify-content: flex-start;
        }

        .message-avatar {
          font-size: 24px;
          display: flex;
          align-items: flex-end;
          min-width: 32px;
          height: 32px;
        }

        .message-content {
          max-width: 70%;
          display: flex;
          flex-direction: column;
          gap: 4px;

          .message-text {
            padding: 10px 14px;
            border-radius: 8px;
            word-break: break-word;
            line-height: 1.5;

            @media (max-width: 600px) {
              max-width: 90vw;
            }
          }

          .message-time {
            font-size: 12px;
            color: #909399;
            padding: 0 8px;
          }
        }

        &.user .message-text {
          background-color: #409eff;
          color: white;
        }

        &.assistant .message-text {
          background-color: #ffffff;
          color: #333;
          border: 1px solid #ebeef5;
        }
      }
    }
  }

  .input-wrapper {
    padding: 20px;
    border-top: 1px solid #ebeef5;
    background-color: #fff;

    :deep(.el-textarea) {
      margin-bottom: 10px;
    }

    .button-group {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }
  }
}
</style>
