<script lang="ts" setup>
import icon from './icon_robot.svg'

defineProps({
  size: {
    type: Number,
    default: 24,
  },
})
</script>

<template>
  <el-avatar
    :size="size"
    class="avatar-gradient"
  >
    <img :src="icon" style="width: 75%" />
  </el-avatar>
</template>
