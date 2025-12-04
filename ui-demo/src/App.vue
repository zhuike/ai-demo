<template>
  <div class="app-wrapper">
    <el-menu
      :default-active="activeMenu"
      mode="horizontal"
      router
      class="app-menu"
    >
      <el-menu-item index="/" class="menu-logo">
        <span>🤖 AI Demo</span>
      </el-menu-item>
      <el-menu-item index="/">Home</el-menu-item>
      <el-menu-item index="/chat">Chat Demo</el-menu-item>
      <el-menu-item index="/ai-chat">AI Chat</el-menu-item>
      <el-menu-item index="/about">About</el-menu-item>
    </el-menu>
    <div class="app-content">
      <router-view />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeMenu = computed(() => router.currentRoute.value.path || '/')
</script>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.app-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;

  .app-menu {
    border-bottom: 1px solid #ebeef5;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    .menu-logo {
      font-weight: bold;
      font-size: 18px;
      margin-right: 20px;

      span {
        color: #409eff;
      }
    }

    :deep(.el-menu-item) {
      &:hover {
        background-color: #f5f7fa !important;
      }
    }
  }

  .app-content {
    flex: 1;
    overflow: auto;
  }
}
</style>