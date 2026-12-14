<script setup lang="ts">
import { computed } from 'vue';
import { getAgreement } from '@/api/web';

interface Props {
  modelValue: boolean;
  code?: number;
  showClose?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  code: 1,
  showClose: true
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'confirm': [];
  'close': [];
}>();

const visible = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value)
});

function handleConfirm() {
  emit('confirm');
  visible.value = false;
}

function handleClose() {
  emit('close');
}
const { locale, t } = useI18n();
const { data: textData, error, pending } = await useAsyncData(
  `policy-dialog-agreement-${props.code}-${locale.value}`,
  async () => {
    const res = await getAgreement(props.code);
    return res?.data;
  },
  {
    watch: [locale, () => props.code]
  }
);
</script>

<template>
  <el-dialog
    v-model="visible"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="true"
    :append-to-body="true"
    :destroy-on-close="false"
    class="policy-dialog"
    modal-class="policy-dialog-overlay"
    align-center
    @close="handleClose"
  >
    <!-- 标题 -->
    <template #header>
      <div class="dialog-header">
        <h3>{{ textData?.title }}</h3>
        <button
          v-if="showClose"
          type="button"
          class="close-btn"
          aria-label="关闭"
          @click="visible = false"
        >
          <SvgIcon
            name="form-close"
            size="20rem"
          />
        </button>
      </div>
    </template>

    <!-- 内容 -->
    <div class="dialog-content">
      <p
        v-if="pending"
        role="status"
      >
        loading...
      </p>
      <p
        v-else-if="error"
        role="alert"
      >
        {{ error.message }}
      </p>
      <div
        v-else
        v-html="textData?.value || ''"
      />
    </div>

    <!-- 底部按钮 -->
    <template #footer>
      <div class="dialog-footer">
        <button
          type="button"
          class="confirm-btn"
          @click="handleConfirm"
        >
          {{ t('component.register.acknowledge') }}
        </button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.dialog-header {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40rem;

  h3 {
    margin: 0;
    color: #17233d;
    font-size: 26rem;
    font-weight: 600;
    text-align: center;
  }

  .close-btn {
    position: absolute;
    top: 30rem;
    right: 30rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    color: #16365f;
    background: transparent;
    border: none;
    cursor: pointer;

    :deep(.el-icon) {
      font-size: 22rem;
    }
  }
}

.dialog-content {
  margin-top: 30rem;
  max-height: min(420rem, 55vh);
  overflow-y: auto;
  padding: 0;
  padding-right: 20rem;
  color: #606a7c;
  font-size: 14rem;
  line-height: 1.8;

  &::-webkit-scrollbar {
    width: 5rem;
  }

  &::-webkit-scrollbar-thumb {
    background: #d5d9e0;
    border-radius: 5rem;
  }
}

.dialog-footer {
  margin-top: 30rem;
  display: flex;
  justify-content: center;

  .confirm-btn {
    min-width: 134rem;
    height: 42rem;
    padding: 0 24rem;
    color: #fff;
    font-size: 16rem;
    background: #002e6d;
    border: none;
    border-radius: 7rem;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #164d91;
    }
  }
}
</style>

<style lang="scss">
/* 遮罩层 */
.policy-dialog-overlay {
  background: rgb(3 12 28 / 75%) !important;
  backdrop-filter: blur(6rem);
}

/* 弹窗主体 */
.policy-dialog {
  width: 1200rem;
  max-width: calc(100vw - 32rem);
  overflow: hidden;
  border-radius: 16rem !important;
  padding: 50rem 50rem 40rem;
  .el-dialog__header {
    padding: 0;
    margin-right: 0;
    font-size: 32rem;
    line-height: 1.4;
  }

  .el-dialog__body {
    padding: 0;
  }

  .el-dialog__footer {
    padding: 0;
  }
}

@media (max-width: 767px) {
  .policy-dialog {
    width: calc(100vw - 32px) !important;
    padding: 16rem;

    .el-dialog__header {
      padding: 0;
      .close-btn {
        right: 15rem;
        top: 15rem;
      }
    }

    .dialog-header h3 {
      font-size: 16rem;
    }

    .dialog-content {
      margin-top: 16rem;
      max-height: 60vh;
      font-size: 13rem;
      padding-right: 5rem;
    }

    .dialog-footer {
      margin-top: 16rem;
    }
  }
}
</style>
