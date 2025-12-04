# 🚀 Spring Alibaba AI 后端服务开发步骤清单

## 目录
1. [项目初始化](#项目初始化)
2. [依赖配置](#依赖配置)
3. [项目结构](#项目结构)
4. [核心配置](#核心配置)
5. [API 接口开发](#api-接口开发)
6. [前后端联调](#前后端联调)
7. [部署和运行](#部署和运行)
8. [常见问题](#常见问题)

---

## 项目初始化

### 步骤 1: 创建 Spring Boot 项目

#### 方式 A：使用 Spring Initializer（推荐）
访问 https://start.spring.io/ 创建项目：

1. **项目信息**
   - Project: Maven Project
   - Language: Java
   - Spring Boot: 2.7.x 或 3.x
   - Group: com.ai.demo
   - Artifact: ai-backend
   - Name: ai-backend
   - Package name: com.ai.demo

2. **添加依赖** (在 Initializer 中搜索并添加)
   - Spring Web
   - Spring Boot DevTools
   - Lombok

#### 方式 B：本地创建
```bash
# 创建项目目录
mkdir ai-backend
cd ai-backend

# 使用 Maven 创建
mvn archetype:generate -DgroupId=com.ai.demo -DartifactId=ai-backend -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
```

### 步骤 2: 项目基本配置

```bash
# 进入项目目录
cd ai-backend

# 查看项目结构
tree /F  # Windows
tree     # Linux/Mac
```

---

## 依赖配置

### 步骤 3: 配置 Maven pom.xml

编辑 `pom.xml`，添加以下依赖：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.ai.demo</groupId>
    <artifactId>ai-backend</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <name>ai-backend</name>
    <description>Spring Alibaba AI Backend Service</description>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>2.7.14</version>
        <relativePath/>
    </parent>

    <properties>
        <java.version>1.8</java.version>
        <spring-cloud.version>2021.0.4</spring-cloud.version>
        <spring-cloud-alibaba.version>2021.0.4.0</spring-cloud-alibaba.version>
    </properties>

    <dependencies>
        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Spring Boot DevTools (热更新) -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>

        <!-- Lombok (简化代码) -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Spring Cloud Alibaba AI (核心依赖) -->
        <dependency>
            <groupId>com.alibaba.cloud</groupId>
            <artifactId>spring-cloud-starter-alibaba-ai</artifactId>
        </dependency>

        <!-- JSON 处理 -->
        <dependency>
            <groupId>com.google.code.gson</groupId>
            <artifactId>gson</artifactId>
        </dependency>

        <!-- JUnit 测试 -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>

        <!-- MySQL 驱动 (可选，用于持久化) -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.33</version>
        </dependency>

        <!-- MyBatis Plus (可选，数据库操作) -->
        <dependency>
            <groupId>com.baomidou</groupId>
            <artifactId>mybatis-plus-boot-starter</artifactId>
            <version>3.5.3.1</version>
        </dependency>

        <!-- Redis (可选，缓存) -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-redis</artifactId>
        </dependency>
    </dependencies>

    <dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>org.springframework.cloud</groupId>
                <artifactId>spring-cloud-dependencies</artifactId>
                <version>${spring-cloud.version}</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
            <dependency>
                <groupId>com.alibaba.cloud</groupId>
                <artifactId>spring-cloud-alibaba-dependencies</artifactId>
                <version>${spring-cloud-alibaba.version}</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

### 步骤 4: 在 IDE 中更新依赖

```bash
# Maven 更新依赖
mvn clean install

# 或使用 IDE 功能（右键项目 > Maven > Update Project）
```

---

## 项目结构

### 步骤 5: 创建标准项目结构

```
ai-backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/ai/demo/
│   │   │       ├── AiBackendApplication.java          # 应用入口
│   │   │       ├── config/
│   │   │       │   ├── AlibabaAiConfig.java           # 阿里云 AI 配置
│   │   │       │   ├── CorsConfig.java                 # 跨域配置
│   │   │       │   └── InterceptorConfig.java          # 拦截器配置
│   │   │       ├── controller/
│   │   │       │   ├── ChatController.java             # 对话接口
│   │   │       │   ├── HealthController.java           # 健康检查
│   │   │       │   └── FileController.java             # 文件上传
│   │   │       ├── service/
│   │   │       │   ├── ChatService.java                # 对话业务层
│   │   │       │   ├── AiService.java                  # AI 服务层
│   │   │       │   └── MessageService.java             # 消息服务
│   │   │       ├── dto/
│   │   │       │   ├── ChatRequest.java                # 请求 DTO
│   │   │       │   ├── ChatResponse.java               # 响应 DTO
│   │   │       │   └── Message.java                    # 消息 DTO
│   │   │       ├── entity/
│   │   │       │   ├── ChatHistory.java                # 对话历史实体
│   │   │       │   └── User.java                       # 用户实体
│   │   │       ├── mapper/
│   │   │       │   └── ChatHistoryMapper.java          # 数据库映射
│   │   │       ├── exception/
│   │   │       │   ├── BusinessException.java          # 业务异常
│   │   │       │   └── GlobalExceptionHandler.java     # 全局异常处理
│   │   │       └── utils/
│   │   │           ├── ResponseUtil.java               # 响应工具
│   │   │           └── ValidateUtil.java               # 验证工具
│   │   └── resources/
│   │       ├── application.yml                         # 应用配置
│   │       ├── application-dev.yml                     # 开发环境配置
│   │       └── application-prod.yml                    # 生产环境配置
│   └── test/
│       └── java/
│           └── com/ai/demo/
│               └── AiBackendApplicationTests.java      # 测试类
├── pom.xml                                             # Maven 配置
├── .gitignore
└── README.md
```

### 步骤 6: 创建基本的目录结构

```bash
# Windows PowerShell
$dirs = @(
    "src/main/java/com/ai/demo",
    "src/main/java/com/ai/demo/config",
    "src/main/java/com/ai/demo/controller",
    "src/main/java/com/ai/demo/service",
    "src/main/java/com/ai/demo/dto",
    "src/main/java/com/ai/demo/entity",
    "src/main/java/com/ai/demo/mapper",
    "src/main/java/com/ai/demo/exception",
    "src/main/java/com/ai/demo/utils",
    "src/main/resources"
)

foreach ($dir in $dirs) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force
    }
}
```

---

## 核心配置

### 步骤 7: 配置 application.yml

创建 `src/main/resources/application.yml`：

```yaml
spring:
  application:
    name: ai-backend
  
  # 数据库配置
  datasource:
    url: jdbc:mysql://localhost:3306/ai_demo?useUnicode=true&characterEncoding=utf8&serverTimezone=UTC
    username: root
    password: root
    driver-class-name: com.mysql.cj.jdbc.Driver
  
  # JPA 配置
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        dialect: org.hibernate.dialect.MySQL8Dialect
  
  # Redis 配置 (可选)
  redis:
    host: localhost
    port: 6379
    password: 
    timeout: 2000

# 服务器配置
server:
  port: 8080
  servlet:
    context-path: /api

# 日志配置
logging:
  level:
    root: INFO
    com.ai.demo: DEBUG

# 阿里云 AI 配置
alibaba:
  cloud:
    ai:
      api-key: your-api-key-here  # 替换为你的 API Key
      api-url: https://api.aliyun.com  # 阿里云 API 地址
```

### 步骤 8: 配置开发环境 application-dev.yml

创建 `src/main/resources/application-dev.yml`：

```yaml
spring:
  profiles:
    active: dev

# 开发环境配置
server:
  port: 8080

logging:
  level:
    root: INFO
    com.ai.demo: DEBUG

# 阿里云 AI 配置 (开发环境)
alibaba:
  cloud:
    ai:
      api-key: your-dev-api-key
      timeout: 30000
```

---

## API 接口开发

### 步骤 9: 创建 DTO 类

#### ChatRequest.java
```java
package com.ai.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRequest {
    // 用户消息内容
    private String message;
    
    // 对话 ID (用于多轮对话)
    private String conversationId;
    
    // 消息历史 (可选)
    private List<Message> messages;
    
    // 模型选择 (gpt-4, gpt-3.5 等)
    private String model;
    
    // 温度参数 (0-1)
    private Double temperature;
    
    // 系统提示词
    private String systemPrompt;
}
```

#### ChatResponse.java
```java
package com.ai.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatResponse {
    // 响应 ID
    private String id;
    
    // AI 响应内容
    private String content;
    
    // 对话 ID
    private String conversationId;
    
    // 响应状态 (success, error, pending)
    private String status;
    
    // 错误信息
    private String errorMessage;
    
    // 使用的模型
    private String model;
    
    // 响应时间戳
    private LocalDateTime timestamp;
    
    // 响应耗时 (毫秒)
    private Long duration;
}
```

#### Message.java
```java
package com.ai.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Message {
    // 消息角色 (user, assistant, system)
    private String role;
    
    // 消息内容
    private String content;
    
    // 消息时间戳
    private LocalDateTime timestamp;
}
```

### 步骤 10: 创建全局响应类

#### ApiResponse.java
```java
package com.ai.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApiResponse<T> {
    // 返回码 (200: 成功, 400: 请求错误, 500: 服务器错误)
    private Integer code;
    
    // 返回消息
    private String message;
    
    // 返回数据
    private T data;
    
    // 时间戳
    private Long timestamp;
    
    public static <T> ApiResponse<T> success(T data) {
        return ApiResponse.<T>builder()
            .code(200)
            .message("success")
            .data(data)
            .timestamp(System.currentTimeMillis())
            .build();
    }
    
    public static <T> ApiResponse<T> error(String message) {
        return ApiResponse.<T>builder()
            .code(500)
            .message(message)
            .timestamp(System.currentTimeMillis())
            .build();
    }
    
    public static <T> ApiResponse<T> badRequest(String message) {
        return ApiResponse.<T>builder()
            .code(400)
            .message(message)
            .timestamp(System.currentTimeMillis())
            .build();
    }
}
```

### 步骤 11: 创建 AI 配置类

#### AlibabaAiConfig.java
```java
package com.ai.demo.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import lombok.Data;

@Configuration
@ConfigurationProperties(prefix = "alibaba.cloud.ai")
@Data
public class AlibabaAiConfig {
    // API Key
    private String apiKey;
    
    // API 地址
    private String apiUrl;
    
    // 超时时间 (毫秒)
    private Integer timeout;
    
    // 默认模型
    private String defaultModel = "gpt-3.5-turbo";
    
    // 最大 Token
    private Integer maxTokens = 2000;
}
```

#### CorsConfig.java (解决跨域问题)
```java
package com.ai.demo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:3000", "http://localhost:5173")
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
            .allowedHeaders("*")
            .allowCredentials(true)
            .maxAge(3600);
    }
}
```

### 步骤 12: 创建 AI 服务层

#### AiService.java
```java
package com.ai.demo.service;

import com.ai.demo.dto.ChatRequest;
import com.ai.demo.dto.ChatResponse;
import com.ai.demo.dto.Message;
import com.ai.demo.config.AlibabaAiConfig;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;

@Slf4j
@Service
public class AiService {
    
    @Autowired
    private AlibabaAiConfig aiConfig;
    
    /**
     * 调用阿里云 AI 生成对话响应
     */
    public ChatResponse chat(ChatRequest request) {
        long startTime = System.currentTimeMillis();
        
        try {
            // 输入验证
            if (request.getMessage() == null || request.getMessage().trim().isEmpty()) {
                throw new IllegalArgumentException("消息不能为空");
            }
            
            // TODO: 调用阿里云 AI API
            // 这里是模拟实现，实际需要调用真实的 API
            String aiResponse = generateResponse(request);
            
            long duration = System.currentTimeMillis() - startTime;
            
            return ChatResponse.builder()
                .id(UUID.randomUUID().toString())
                .content(aiResponse)
                .conversationId(request.getConversationId() != null ? 
                    request.getConversationId() : UUID.randomUUID().toString())
                .status("success")
                .model(request.getModel() != null ? request.getModel() : aiConfig.getDefaultModel())
                .timestamp(LocalDateTime.now())
                .duration(duration)
                .build();
                
        } catch (Exception e) {
            log.error("AI 服务调用失败", e);
            return ChatResponse.builder()
                .id(UUID.randomUUID().toString())
                .status("error")
                .errorMessage(e.getMessage())
                .timestamp(LocalDateTime.now())
                .build();
        }
    }
    
    /**
     * 生成 AI 响应 (模拟)
     */
    private String generateResponse(ChatRequest request) {
        String message = request.getMessage().toLowerCase();
        
        Map<String, String> responses = new HashMap<>();
        responses.put("hello", "你好！很高兴见到你。我是 AI 助手。");
        responses.put("help", "我可以帮助你解答各种问题，请告诉我你需要什么。");
        responses.put("time", "当前时间是 " + LocalDateTime.now());
        responses.put("weather", "我无法获取实时天气信息，请查看天气预报应用。");
        
        for (Map.Entry<String, String> entry : responses.entrySet()) {
            if (message.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        
        return "感谢你的提问。我正在思考你的问题，请稍候...";
    }
    
    /**
     * 多轮对话
     */
    public ChatResponse chatMultiTurn(ChatRequest request) {
        // 处理消息历史
        List<Message> history = request.getMessages() != null ? 
            request.getMessages() : new ArrayList<>();
        
        // 添加新消息
        Message userMessage = new Message("user", request.getMessage(), LocalDateTime.now());
        history.add(userMessage);
        
        // 调用 AI 服务
        ChatResponse response = chat(request);
        
        // 添加 AI 响应
        Message assistantMessage = new Message("assistant", 
            response.getContent(), LocalDateTime.now());
        history.add(assistantMessage);
        
        return response;
    }
}
```

### 步骤 13: 创建对话业务服务

#### ChatService.java
```java
package com.ai.demo.service;

import com.ai.demo.dto.ChatRequest;
import com.ai.demo.dto.ChatResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class ChatService {
    
    @Autowired
    private AiService aiService;
    
    /**
     * 发送聊天消息
     */
    public ChatResponse sendMessage(ChatRequest request) {
        log.info("发送消息: {}", request.getMessage());
        return aiService.chat(request);
    }
    
    /**
     * 多轮对话
     */
    public ChatResponse sendMultiTurnMessage(ChatRequest request) {
        log.info("多轮对话消息: {}", request.getMessage());
        return aiService.chatMultiTurn(request);
    }
    
    /**
     * 清空对话
     */
    public void clearConversation(String conversationId) {
        log.info("清空对话: {}", conversationId);
        // TODO: 从数据库删除对话历史
    }
}
```

### 步骤 14: 创建控制器

#### ChatController.java
```java
package com.ai.demo.controller;

import com.ai.demo.dto.ApiResponse;
import com.ai.demo.dto.ChatRequest;
import com.ai.demo.dto.ChatResponse;
import com.ai.demo.service.ChatService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/chat")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class ChatController {
    
    @Autowired
    private ChatService chatService;
    
    /**
     * 发送单条消息
     * POST /api/chat/message
     */
    @PostMapping("/message")
    public ApiResponse<ChatResponse> sendMessage(@RequestBody ChatRequest request) {
        try {
            ChatResponse response = chatService.sendMessage(request);
            return ApiResponse.success(response);
        } catch (Exception e) {
            log.error("发送消息失败", e);
            return ApiResponse.error(e.getMessage());
        }
    }
    
    /**
     * 多轮对话
     * POST /api/chat/multi-turn
     */
    @PostMapping("/multi-turn")
    public ApiResponse<ChatResponse> multiTurnChat(@RequestBody ChatRequest request) {
        try {
            ChatResponse response = chatService.sendMultiTurnMessage(request);
            return ApiResponse.success(response);
        } catch (Exception e) {
            log.error("多轮对话失败", e);
            return ApiResponse.error(e.getMessage());
        }
    }
    
    /**
     * 清空对话
     * POST /api/chat/clear/{conversationId}
     */
    @PostMapping("/clear/{conversationId}")
    public ApiResponse<String> clearConversation(@PathVariable String conversationId) {
        try {
            chatService.clearConversation(conversationId);
            return ApiResponse.success("对话已清空");
        } catch (Exception e) {
            log.error("清空对话失败", e);
            return ApiResponse.error(e.getMessage());
        }
    }
    
    /**
     * 健康检查
     * GET /api/chat/health
     */
    @GetMapping("/health")
    public ApiResponse<String> health() {
        return ApiResponse.success("服务正常");
    }
}
```

#### HealthController.java
```java
package com.ai.demo.controller;

import com.ai.demo.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/health")
public class HealthController {
    
    @GetMapping
    public ApiResponse<Map<String, Object>> health() {
        Map<String, Object> healthInfo = new HashMap<>();
        healthInfo.put("status", "UP");
        healthInfo.put("timestamp", System.currentTimeMillis());
        healthInfo.put("service", "ai-backend");
        return ApiResponse.success(healthInfo);
    }
}
```

### 步骤 15: 全局异常处理

#### GlobalExceptionHandler.java
```java
package com.ai.demo.exception;

import com.ai.demo.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    /**
     * 处理业务异常
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public ApiResponse<String> handleIllegalArgument(
        IllegalArgumentException e, WebRequest request) {
        log.error("参数异常", e);
        return ApiResponse.badRequest(e.getMessage());
    }
    
    /**
     * 处理通用异常
     */
    @ExceptionHandler(Exception.class)
    public ApiResponse<String> handleGlobalException(
        Exception e, WebRequest request) {
        log.error("系统异常", e);
        return ApiResponse.error("系统内部错误: " + e.getMessage());
    }
}
```

### 步骤 16: 创建应用入口

#### AiBackendApplication.java
```java
package com.ai.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AiBackendApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(AiBackendApplication.class, args);
    }
}
```

---

## 前后端联调

### 步骤 17: 更新前端配置

编辑 `.env` 或 `.env.local` 文件：

```env
# 前端 API 配置
VITE_API_BASE_URL=http://localhost:8080/api
VITE_API_TIMEOUT=30000
```

### 步骤 18: 创建前端 API 服务

创建 `src/services/chatApi.ts`：

```typescript
import request from '@/utils/request'

export interface ChatRequest {
  message: string
  conversationId?: string
  model?: string
  temperature?: number
  systemPrompt?: string
}

export interface ChatResponse {
  id: string
  content: string
  conversationId: string
  status: string
  errorMessage?: string
  model: string
  timestamp: string
  duration: number
}

/**
 * 发送对话消息
 */
export const sendChatMessage = (data: ChatRequest) => {
  return request.post<ChatResponse>('/chat/message', data)
}

/**
 * 多轮对话
 */
export const sendMultiTurnMessage = (data: ChatRequest) => {
  return request.post<ChatResponse>('/chat/multi-turn', data)
}

/**
 * 清空对话
 */
export const clearChat = (conversationId: string) => {
  return request.post(`/chat/clear/${conversationId}`)
}

/**
 * 健康检查
 */
export const healthCheck = () => {
  return request.get('/chat/health')
}
```

### 步骤 19: 修改前端对话组件调用真实 API

编辑 `src/views/AIChat.vue` 中的 `sendMessage` 方法：

```typescript
import { sendChatMessage } from '@/services/chatApi'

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
    // 调用后端 API
    const response = await sendChatMessage({
      message: userMessage,
      conversationId: currentConversationId.value,
      model: settings.model,
      temperature: settings.temperature,
      systemPrompt: settings.systemPrompt,
    })

    // 添加 AI 响应
    messages.value.push({
      role: 'assistant',
      content: response.content,
      timestamp: new Date(response.timestamp),
    })

    // 更新对话 ID
    currentConversationId.value = response.conversationId

  } catch (error) {
    ElMessage.error('发送消息失败: ' + error.message)
    console.error('Error:', error)
  } finally {
    loading.value = false
    scrollToBottom()
  }
}
```

---

## 部署和运行

### 步骤 20: 编译和运行后端

```bash
# 1. 使用 Maven 编译
mvn clean package

# 2. 运行应用
java -jar target/ai-backend-1.0.0.jar

# 或使用 Maven 直接运行
mvn spring-boot:run

# 3. 指定配置文件运行
java -jar target/ai-backend-1.0.0.jar --spring.profiles.active=dev
```

### 步骤 21: 验证后端服务

```bash
# 1. 测试健康检查
curl http://localhost:8080/api/health

# 2. 测试对话接口
curl -X POST http://localhost:8080/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message":"你好"}'

# 3. 使用 PowerShell 测试
$body = @{message="你好"} | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:8080/api/chat/message" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

### 步骤 22: 前后端完整联调

1. **启动后端服务**
```bash
mvn spring-boot:run
```

2. **启动前端开发服务器**
```bash
npm run dev
```

3. **测试流程**
   - 打开 http://localhost:3000 或 http://localhost:5173
   - 进入 AI Chat 页面
   - 输入消息并发送
   - 验证是否收到后端响应

---

## 常见问题

### Q1: 如何获取阿里云 AI API Key？

1. 访问 [阿里云控制台](https://bailian.console.aliyun.com)
2. 创建或选择项目
3. 获取 API Key
4. 在 `application.yml` 中配置

### Q2: 跨域问题 (CORS)

**错误**: `Access to XMLHttpRequest has been blocked by CORS policy`

**解决方案**:
```java
// 已在 CorsConfig.java 中配置
// 确保前端地址在允许列表中
.allowedOrigins("http://localhost:3000", "http://localhost:5173")
```

### Q3: 数据库连接失败

```bash
# 检查 MySQL 是否运行
mysql -u root -p

# 更新 application.yml 中的数据库配置
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ai_demo
    username: root
    password: your-password
```

### Q4: 如何集成真实的阿里云 AI API？

创建 `AlibabaaAiApiClient.java`：

```java
package com.ai.demo.client;

import com.google.gson.Gson;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Component
public class AlibabaAiApiClient {
    
    @Autowired
    private RestTemplate restTemplate;
    
    public String callAlibabaAiApi(String message) {
        try {
            // TODO: 实现真实 API 调用
            // 使用 RestTemplate 或 HttpClient 调用阿里云 API
            return "这是来自阿里云 AI 的响应";
        } catch (Exception e) {
            log.error("调用阿里云 AI API 失败", e);
            throw new RuntimeException("AI API 调用失败");
        }
    }
}
```

### Q5: 如何启用日志跟踪？

编辑 `application.yml`：

```yaml
logging:
  level:
    root: INFO
    com.ai.demo: DEBUG
    org.springframework.web: DEBUG
  pattern:
    console: "%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n"
    file: "%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n"
  file:
    name: logs/ai-backend.log
```

---

## 快速检查清单

- [ ] 创建 Spring Boot 项目
- [ ] 配置 pom.xml 依赖
- [ ] 创建项目目录结构
- [ ] 编写 application.yml 配置
- [ ] 创建 DTO 和实体类
- [ ] 实现 AiService 业务逻辑
- [ ] 创建 ChatController 接口
- [ ] 配置 CORS 跨域
- [ ] 配置全局异常处理
- [ ] 编译和运行应用
- [ ] 验证健康检查接口
- [ ] 更新前端配置
- [ ] 创建前端 API 服务
- [ ] 修改前端组件调用 API
- [ ] 完整前后端联调测试
- [ ] 验证对话功能完整性

---

## 下一步学习方向

### 数据库集成
- [ ] 集成 MySQL 保存对话历史
- [ ] 使用 MyBatis Plus 进行数据库操作
- [ ] 实现对话查询功能

### 高级功能
- [ ] 集成真实的阿里云 AI API
- [ ] 实现 WebSocket 实时通信
- [ ] 添加用户认证 (JWT)
- [ ] 文件上传处理

### 部署和运维
- [ ] Docker 容器化
- [ ] Kubernetes 部署
- [ ] CI/CD 流程
- [ ] 性能监控和日志分析

---

**祝你后端开发顺利！** 🚀
