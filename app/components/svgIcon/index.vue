<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { getSvg } from '@/utils/svg';

defineOptions({
  name: 'SvgIcon'
});

const props = withDefaults(
  defineProps<{
    domId?: string;
    name: string;
    size?: string;
    color?: string;
    svgContent?: string;
  }>(),
  {
    size: '16rem',
    color: 'inherit'
  }
);

const style = computed(() => {
  let height = props.size;
  let width = props.size;
  if (/\s/.test(props.size)) {
    const arr = props.size.split(' ');
    width = arr[0];
    height = arr[1];
  }
  return {
    width,
    height,
    color: props.color
  };
});

const svgContent = ref('');
const viewBox = ref('');

async function loadSvg() {
  const name = props.name;
  try {
    const svg = await getSvg(name);
    if (props.name !== name) {
      return;
    }
    viewBox.value = svg.viewBox;
    svgContent.value = svg.content;
  }
  catch (error) {
    console.error('加载 SVG 失败:', error);
  }
}

onMounted(() => {
  loadSvg();
});

watch(
  () => props.name,
  () => {
    loadSvg();
  }
);
</script>

<template>
  <svg
    :id="domId"
    class="iconfont"
    :style="style"
    :viewBox="viewBox || undefined"
    aria-hidden="true"
    v-html="svgContent"
  />
</template>
