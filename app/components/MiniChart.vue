<script setup lang="ts">
import { computed, useId } from 'vue';

interface Props {
  /** 收盘价数据 */
  closes: (string | number)[];
  /** 主题颜色 */
  color?: string;
  /** 图表宽度 */
  width?: number;
  /** 图表高度 */
  height?: number;
}

const props = withDefaults(defineProps<Props>(), {
  color: '#F56C6C',
  width: 140,
  height: 44
});

const gradientId = `mini-chart-${useId()}`;

const chartData = computed(() => {
  const values = props.closes
    .map(Number)
    .filter(Number.isFinite);

  if (!values.length)
    return '';

  const padding = 3;
  const chartWidth = props.width - padding * 2;
  const chartHeight = props.height - padding * 2;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  // 生成波形坐标
  const points = values.map((value, index) => {
    const x = padding + (index / Math.max(values.length - 1, 1)) * chartWidth;

    const y
      = padding + chartHeight - ((value - min) / range) * chartHeight;

    return { x, y };
  });

  // 生成面积路径
  const first = points[0];
  const last = points[points.length - 1];
  const bottom = props.height - padding;

  return [
    `M ${first.x} ${bottom}`,
    `L ${points.map(point => `${point.x} ${point.y}`).join(' L ')}`,
    `L ${last.x} ${bottom}`,
    'Z'
  ].join(' ');
});
</script>

<template>
  <svg
    :width="width"
    :height="height"
    :viewBox="`0 0 ${width} ${height}`"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    class="mini-chart"
  >
    <defs>
      <linearGradient
        :id="gradientId"
        x1="0"
        y1="0"
        x2="0"
        y2="1"
      >
        <stop
          offset="0%"
          :stop-color="color"
          stop-opacity="0.55"
        />
        <stop
          offset="100%"
          :stop-color="color"
          stop-opacity="0.08"
        />
      </linearGradient>
    </defs>

    <!-- 波形区域 -->
    <path
      v-if="chartData"
      :d="chartData"
      :fill="`url(#${gradientId})`"
    />
  </svg>
</template>

<style scoped>
.mini-chart {
  display: block;
  flex-shrink: 0;
}
</style>
