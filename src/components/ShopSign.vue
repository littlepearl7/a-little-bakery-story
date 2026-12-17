<script setup>
import { computed } from 'vue';
import { profile } from '../profile';
const props = defineProps({ variant: { type: String, default: 'cover' } });
const sign = computed(() => props.variant === 'interior'
  ? { x: 213, y: 119, angle: 3, size: 29, width: 190 }
  : { x: 485, y: 383, angle: -7, size: 32, width: 245 });
</script>

<template>
  <svg class="personal-sign" viewBox="0 0 720 1280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <text :x="sign.x" :y="sign.y" :transform="'rotate(' + sign.angle + ' ' + sign.x + ' ' + sign.y + ')'"
      :font-size="sign.size" text-anchor="middle">{{ profile.surname }}记烘焙</text>
  </svg>
</template>

<style scoped>
.personal-sign{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.personal-sign text{fill:#794626;font-family:'KaiTi','STKaiti','Songti SC',serif;font-weight:700;letter-spacing:2px}
</style>
