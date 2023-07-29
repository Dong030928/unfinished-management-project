<template>
  <div class="app-main">
    <router-view v-slot="{ Component }"
                 class="wrapper">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>
<script setup></script>
<style lang="scss" scoped>
.app-main {
  min-width: 980px;
  width: 100%;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  .wrapper {
    position: relative;
    margin: 105px 20px 0px;
    box-sizing: border-box;
  }
}
</style>
