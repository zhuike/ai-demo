# ⚡ 后端快速参考指南

## 🎯 核心开发清单 (快速版)

### 第一阶段: 项目初始化
```bash
# 1. 使用 Spring Initializer 或本地创建项目
# 访问: https://start.spring.io/

# 2. 选择配置
- Project: Maven Project
- Language: Java
- Spring Boot: 2.7.x
- Group: com.ai.demo
- Artifact: ai-backend

# 3. 添加依赖
- Spring Web
- Spring Boot DevTools
- Lombok
```

### 第二阶段: 依赖配置
```bash
# 1. 更新 pom.xml
# 添加关键依赖:
# - spring-cloud-starter-alibaba-ai
# - gson
# - mysql-connector-java
# - mybatis-plus-boot-starter (可选)

# 2. Maven 安装依赖
mvn clean install
```

### 第三阶段: 项目结构
```
src/main/java/com/ai/demo/
├── controller/
│   ├── ChatController.java
│   └── HealthController.java
├── service/
│   ├── ChatService.java
│   └── AiService.java
├── dto/
│   ├── ChatRequest.java
│   ├── ChatResponse.java
│   ├── Message.java
│   └── ApiResponse.java
├── config/
│   ├── AlibabaAiConfig.java
│   └── CorsConfig.java
├── exception/
│   └── GlobalExceptionHandler.java
└── AiBackendApplication.java
```

### 第四阶段: 配置文件
```yaml
# application.yml
spring:
  application:
    name: ai-backend
  datasource:
    url: jdbc:mysql://localhost:3306/ai_demo
    username: root
    password: root

server:
  port: 8080
  servlet:
    context-path: /api

alibaba:
  cloud:
    ai:
      api-key: your-api-key-here
```

### 第五阶段: 核心代码

#### 最简版 ChatController.java
```java
@RestController
@RequestMapping("/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {
    
    @Autowired
    private ChatService chatService;
    
    @PostMapping("/message")
    public ApiResponse<ChatResponse> sendMessage(@RequestBody ChatRequest request) {
        ChatResponse response = chatService.sendMessage(request);
        return ApiResponse.success(response);
    }
    
    @GetMapping("/health")
    public ApiResponse<String> health() {
        return ApiResponse.success("服务正常");
    }
}
```

#### 最简版 ChatService.java
```java
@Service
public class ChatService {
    
    @Autowired
    private AiService aiService;
    
    public ChatResponse sendMessage(ChatRequest request) {
        return aiService.chat(request);
    }
}
```

#### 最简版 AiService.java
```java
@Service
public class AiService {
    
    public ChatResponse chat(ChatRequest request) {
        String response = "这是 AI 的回复：" + request.getMessage();
        
        return ChatResponse.builder()
            .id(UUID.randomUUID().toString())
            .content(response)
            .status("success")
            .timestamp(LocalDateTime.now())
            .build();
    }
}
```

### 第六阶段: 运行和测试
```bash
# 1. 运行应用
mvn spring-boot:run

# 2. 测试健康检查
curl http://localhost:8080/api/health

# 3. 测试对话接口
curl -X POST http://localhost:8080/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message":"你好"}'
```

### 第七阶段: 前后端联调
```bash
# 1. 启动后端
mvn spring-boot:run

# 2. 启动前端
npm run dev

# 3. 前端调用后端 API
// src/services/chatApi.ts
export const sendChatMessage = (data) => {
  return axios.post('/api/chat/message', data)
}

// 在组件中使用
const response = await sendChatMessage({ message: '你好' })
```

---

## 🔧 常用命令

| 命令 | 说明 |
|------|------|
| `mvn clean install` | 清理并安装依赖 |
| `mvn spring-boot:run` | 启动开发服务器 |
| `mvn clean package` | 编译打包 |
| `java -jar target/*.jar` | 运行 JAR 包 |
| `mvn test` | 运行测试 |

---

## 📡 API 接口清单

### 对话接口
```
POST /api/chat/message
Content-Type: application/json

{
  "message": "你好",
  "conversationId": "xxx",
  "model": "gpt-3.5-turbo",
  "temperature": 0.7
}

Response:
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "xxx",
    "content": "你好，有什么我可以帮助你的吗？",
    "conversationId": "xxx",
    "status": "success",
    "timestamp": "2024-12-04T10:30:00",
    "duration": 1500
  }
}
```

### 健康检查
```
GET /api/health
Response:
{
  "code": 200,
  "message": "success",
  "data": "服务正常"
}
```

### 清空对话
```
POST /api/chat/clear/{conversationId}
Response:
{
  "code": 200,
  "message": "success",
  "data": "对话已清空"
}
```

---

## 🐛 常见问题速查

### CORS 跨域错误
```java
// 在 config 包中创建 CorsConfig.java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:3000")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowCredentials(true)
            .maxAge(3600);
    }
}
```

### API Key 配置
```yaml
# application.yml
alibaba:
  cloud:
    ai:
      api-key: your-api-key  # 替换为实际的 Key
      api-url: https://api.aliyun.com
```

### 数据库连接失败
```bash
# 1. 检查 MySQL 服务是否启动
# 2. 验证数据库用户名和密码
# 3. 确保数据库存在

# 创建数据库
CREATE DATABASE ai_demo CHARACTER SET utf8mb4;
```

---

## 📱 前端调用示例

```typescript
// 1. 创建 API 服务
// src/services/chatApi.ts
import request from '@/utils/request'

export const sendChatMessage = (message: string) => {
  return request.post('/chat/message', {
    message: message,
    conversationId: 'default'
  })
}

// 2. 在组件中调用
import { sendChatMessage } from '@/services/chatApi'

const sendMessage = async () => {
  try {
    const response = await sendChatMessage(inputMessage.value)
    messages.value.push({
      role: 'assistant',
      content: response.data.content,
      timestamp: new Date()
    })
  } catch (error) {
    console.error('发送失败:', error)
  }
}

// 3. 前端环境变量配置
// .env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🚀 快速完成流程 (30 分钟)

```
第 1-5 分钟:   项目初始化 + 依赖配置
第 6-10 分钟:  创建基础 DTO 和配置类
第 11-15 分钟: 创建 Service 和 Controller
第 16-20 分钟: 配置 CORS 和异常处理
第 21-25 分钟: 编译运行 + API 测试
第 26-30 分钟: 前后端联调 + 功能验证
```

---

## ✅ 验证清单

- [ ] Maven 依赖全部下载成功
- [ ] 项目能成功编译
- [ ] 应用能成功启动 (端口 8080)
- [ ] 健康检查接口 `/api/health` 返回 200
- [ ] 对话接口 `/api/chat/message` 能接收和响应请求
- [ ] 前端 API 配置正确指向后端
- [ ] 前端对话页面能与后端通信
- [ ] 消息能正确发送和接收

---

## 🔗 相关资源链接

- [Spring Boot 官方文档](https://spring.io/projects/spring-boot)
- [阿里云 AI 文档](https://help.aliyun.com)
- [Maven 中央仓库](https://mvnrepository.com)
- [Lombok 文档](https://projectlombok.org)

---

**快速上手，轻松开发！** ⚡
