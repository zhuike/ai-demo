<template>
  <div class="advanced-chat-container">
    <el-card class="chat-panel">
      <template #header>
        <div class="panel-header">
          <div class="header-title">
            <span class="title-icon">✨</span>
            <span class="title-text">AI 智能对话系统</span>
          </div>
          <div class="header-actions">
            <el-tooltip content="清空对话">
              <el-button
                type="danger"
                size="small"
                icon="Delete"
                @click="clearChat"
                circle
              />
            </el-tooltip>
          </div>
        </div>
      </template>

      <el-tabs v-model="activeTab" class="chat-tabs">
        <!-- 对话标签 -->
        <el-tab-pane label="💬 对话" name="chat">
          <div class="chat-content">
            <!-- 消息列表 -->
            <div ref="messagesContainer" class="messages-container">
              <div
                v-for="(message, index) in messages"
                :key="index"
                :class="['message-item', message.role]"
              >
                <div class="message-avatar">
                  <el-avatar
                    :size="40"
                    :src="message.role === 'user' ? userAvatar : aiAvatar"
                  />
                </div>
                <div class="message-body">
                  <div class="message-header">
                    <span class="message-author">
                      {{ message.role === 'user' ? '你' : 'AI 助手' }}
                    </span>
                    <span class="message-time">{{ formatTime(message.timestamp) }}</span>
                  </div>
                  <div class="message-text">{{ message.content }}</div>
                </div>
              </div>

              <!-- 加载动画 -->
              <div v-if="loading" class="message-item assistant">
                <div class="message-avatar">
                  <el-avatar :size="40" :src="aiAvatar" />
                </div>
                <div class="message-body">
                  <div class="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 输入区域 -->
            <div class="input-section">
              <div class="input-toolbar">
                <el-button-group>
                  <el-tooltip content="发送快捷键：Ctrl+Enter">
                    <el-button
                      type="info"
                      size="small"
                      @click="showQuickReplies = !showQuickReplies"
                    >
                      💡 快速回复
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </div>

              <!-- 快速回复 -->
              <div v-if="showQuickReplies" class="quick-replies">
                <el-button
                  v-for="(reply, index) in quickReplies"
                  :key="index"
                  type="primary"
                  link
                  size="small"
                  @click="sendQuickReply(reply)"
                >
                  {{ reply }}
                </el-button>
              </div>

              <div class="input-box">
                <el-input
                  v-model="inputMessage"
                  type="textarea"
                  :rows="3"
                  placeholder="输入你的问题（支持 Ctrl+Enter 发送）"
                  @keydown="handleKeydown"
                  clearable
                />
              </div>

              <div class="input-actions">
                <el-button
                  type="primary"
                  :loading="loading"
                  @click="sendMessage"
                >
                  {{ loading ? '思考中...' : '发送消息' }}
                </el-button>
                <el-button @click="resetInput">重置</el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <!-- 设置标签 -->
        <el-tab-pane label="⚙️ 设置" name="settings">
          <div class="settings-content">
            <el-form label-width="100px">
              <el-form-item label="AI 模型">
                <el-select v-model="settings.model" placeholder="选择 AI 模型">
                  <el-option label="GPT-4" value="gpt-4" />
                  <el-option label="GPT-3.5" value="gpt-3.5" />
                  <el-option label="Claude" value="claude" />
                </el-select>
              </el-form-item>

              <el-form-item label="温度">
                <el-slider
                  v-model="settings.temperature"
                  :min="0"
                  :max="1"
                  :step="0.1"
                />
              </el-form-item>

              <el-form-item label="系统提示">
                <el-input
                  v-model="settings.systemPrompt"
                  type="textarea"
                  :rows="4"
                  placeholder="设置 AI 的系统提示词..."
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="saveSettings">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <!-- 帮助标签 -->
        <el-tab-pane label="❓ 帮助" name="help">
          <div class="help-content">
            <el-collapse>
              <el-collapse-item title="如何使用？" name="1">
                <p>1. 在输入框中输入你的问题</p>
                <p>2. 点击"发送消息"按钮或按 Ctrl+Enter</p>
                <p>3. 等待 AI 的响应</p>
                <p>4. 可以在"快速回复"中选择预设问题</p>
              </el-collapse-item>

              <el-collapse-item title="支持的快捷键" name="2">
                <p>• Ctrl+Enter: 快速发送消息</p>
                <p>• 点击"快速回复"按钮查看预设问题</p>
              </el-collapse-item>

              <el-collapse-item title="关于 ai-vue-element" name="3">
                <p>ai-vue-element 是一个强大的 Vue 3 + Element Plus 组件库</p>
                <p>专门为 AI 应用设计，提供了丰富的 UI 组件和工具</p>
              </el-collapse-item>
            </el-collapse>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { nextTick, reactive, ref } from 'vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface Settings {
  model: string
  temperature: number
  systemPrompt: string
}

// 数据
const messages = ref<Message[]>([
  {
    role: 'assistant',
    content: '👋 你好！我是你的 AI 助手。我可以帮助你解答问题、提供建议或进行创意写作。请告诉我你需要什么帮助？',
    timestamp: new Date(),
  },
])

const inputMessage = ref('')
const loading = ref(false)
const activeTab = ref('chat')
const showQuickReplies = ref(false)
const messagesContainer = ref<HTMLElement>()

const userAvatar = 'https://cube.elemecdn.com/0/88/03b0f476b1670f3b02c58149b8f5f.jpg'
const aiAvatar = 'https://gw.alipayobjects.com/zos/rmsportal/WhxKECNvanHWMGR5CNPk.png'

const quickReplies = [
  '你能帮我编写代码吗？',
  '什么是 AI？',
  '推荐一本书',
  '我想学习编程',
  '你能解释一下什么是机器学习吗？',
]

const settings = reactive<Settings>({
  model: 'gpt-4',
  temperature: 0.7,
  systemPrompt: '你是一个有帮助的 AI 助手，能够用中文和英文进行交流。',
})

// 方法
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
  showQuickReplies.value = false

  try {
    // 模拟 AI 响应延迟
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiResponse = generateAIResponse(userMessage)
    messages.value.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date(),
    })
  } catch (error) {
    ElMessage.error('发送消息失败，请重试')
    console.error('Error:', error)
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

const sendQuickReply = (reply: string) => {
  inputMessage.value = reply
  nextTick(() => sendMessage())
}

const generateAIResponse = (userMessage: string): string => {
  const responseMap: Record<string, string[]> = {
    编码: [
      '当然可以！我很擅长编写各种编程语言的代码。请告诉我你想要什么功能的代码？',
      '我可以帮助你编写 Python、JavaScript、Java 等多种语言的代码。你需要什么样的代码？',
    ],
    ai: [
      'AI（人工智能）是指由人制造出来的机器所表现的智能。它能够执行需要人类智能才能完成的任务。',
      'AI 包括机器学习、深度学习、自然语言处理等多个领域，应用非常广泛。',
    ],
    书: [
      '我推荐你读《深度学习》这本书，它是学习 AI 的经典著作。',
      '如果你想学习编程，《Python 编程：从入门到精通》是个不错的选择。',
    ],
    编程: [
      '学习编程很有意思！建议从 Python 或 JavaScript 开始学起，它们都有很好的文档和社区。',
      '编程学习的关键是多练习。建议完成一些小项目来加深理解。',
    ],
    机器学习: [
      '机器学习是 AI 的一个重要分支，它使计算机能够从数据中学习并改进性能。',
      '机器学习包括监督学习、无监督学习和强化学习等多个分支。',
    ],
  }

  const lowerMessage = userMessage.toLowerCase()

  for (const [key, responses] of Object.entries(responseMap)) {
    if (lowerMessage.includes(key)) {
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }

  return `感谢你的提问："${userMessage}"。这是一个很好的问题。根据我的理解，我可以为你提供以下信息...（这里应该接入真实的 AI API）。如果你有更多问题，请继续提问！`
}

const clearChat = () => {
  messages.value = [
    {
      role: 'assistant',
      content: '👋 对话已清空。我是你的 AI 助手，有什么我可以帮助你的吗？',
      timestamp: new Date(),
    },
  ]
  ElMessage.success('对话已清空')
}

const resetInput = () => {
  inputMessage.value = ''
}

const formatTime = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.ctrlKey && event.key === 'Enter') {
    sendMessage()
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

const saveSettings = () => {
  ElMessage.success('设置已保存')
  console.log('Settings saved:', settings)
}
</script>

<style lang="scss" scoped>
.advanced-chat-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  .chat-panel {
    width: 100%;
    max-width: 900px;
    height: 90vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

    :deep(.el-card__header) {
      padding: 20px;
      border-bottom: 1px solid #ebeef5;

      .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .header-title {
          display: flex;
          align-items: center;
          gap: 12px;

          .title-icon {
            font-size: 24px;
          }

          .title-text {
            font-size: 20px;
            font-weight: bold;
            color: #333;
          }
        }

        .header-actions {
          display: flex;
          gap: 10px;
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

  .chat-tabs {
    flex: 1;
    display: flex;
    flex-direction: column;

    :deep(.el-tabs__content) {
      flex: 1;
      overflow: hidden;
    }
  }

  .chat-content {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
  }

  .messages-container {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #f9fafc;

    &::-webkit-scrollbar {
      width: 8px;

      &-thumb {
        background-color: #d0d0d0;
        border-radius: 4px;

        &:hover {
          background-color: #909399;
        }
      }
    }
  }

  .message-item {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    animation: slideIn 0.3s ease-in-out;

    &.user {
      justify-content: flex-end;

      .message-body {
        background-color: #409eff;
        color: white;
        border-radius: 12px 0 12px 12px;
      }
    }

    &.assistant {
      justify-content: flex-start;

      .message-body {
        background-color: #ffffff;
        color: #333;
        border: 1px solid #ebeef5;
        border-radius: 0 12px 12px 12px;
      }
    }

    .message-avatar {
      flex-shrink: 0;
    }

    .message-body {
      max-width: 65%;
      padding: 12px;
      word-break: break-word;
      line-height: 1.6;
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      font-size: 12px;

      .message-author {
        font-weight: bold;
      }

      .message-time {
        opacity: 0.7;
        margin-left: 8px;
      }
    }

    .message-text {
      font-size: 14px;
    }

    .loading-dots {
      display: flex;
      gap: 4px;
      padding: 8px 0;

      span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #409eff;
        animation: pulse 1.4s infinite;

        &:nth-child(2) {
          animation-delay: 0.2s;
        }

        &:nth-child(3) {
          animation-delay: 0.4s;
        }
      }
    }
  }

  .input-section {
    border-top: 1px solid #ebeef5;
    background-color: #fff;
    padding: 12px;
  }

  .input-toolbar {
    margin-bottom: 8px;
  }

  .quick-replies {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
    padding: 8px;
    background-color: #f0f9ff;
    border-radius: 4px;
  }

  .input-box {
    margin-bottom: 10px;

    :deep(.el-textarea) {
      .el-input__wrapper {
        padding: 8px;
      }
    }
  }

  .input-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .settings-content,
  .help-content {
    padding: 20px;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 8px;

      &-thumb {
        background-color: #d0d0d0;
        border-radius: 4px;
      }
    }
  }

  .help-content {
    p {
      margin: 8px 0;
      line-height: 1.8;
    }
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}
</style>
