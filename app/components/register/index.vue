<script setup lang="ts">
/* eslint-disable vue/custom-event-name-casing */
import type { FormInstance, FormRules } from 'element-plus';
import { Hide, View } from '@element-plus/icons-vue';
import { computed, onBeforeUnmount, reactive, ref } from 'vue';
import { codeEmailApi, codeRegisterApi, getAreaList, sendCodeApi, sendEmailApi } from '@/api/web';

type RegisterType = 'email' | 'phone';
interface RegisterPayload {
  type: RegisterType;
  country: string;
  dialCode: string;
  email?: string;
  phone?: string;
  code: string;
  password: string;
  inviteCode?: string;
}

const props = withDefaults(defineProps<{
  modelValue: boolean;
  appleQrCode?: string;
  androidQrCode?: string;
  termsUrl?: string;
  privacyUrl?: string;
}>(), {
  appleQrCode: '',
  androidQrCode: '',
  termsUrl: '',
  privacyUrl: ''
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'submit': [payload: RegisterPayload];
  'send-code': [payload: { type: RegisterType; account: string; dialCode: string }];
  'social-login': [provider: 'google' | 'apple'];
  'open-link': [type: 'terms' | 'privacy'];
}>();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const formRef = ref<FormInstance>();
const activeType = ref<RegisterType>('email');
const passwordVisible = ref(false);
const inviteExpanded = ref(true);
const successVisible = ref(true);
const countdown = ref(0);
let countdownTimer: ReturnType<typeof setInterval> | undefined;

const { data: countryOptions } = await useAsyncData(
  `area-${locale.value}`,
  async () => {
    const res = await getAreaList();
    return res.data.map((item) => {
      return {
        label: item.name,
        value: item.areaCode,
        dialCode: `+${item.areaCode}`
      };
    });
  }
);
const form = reactive({
  country: '',
  dialCode: '+86',
  email: '',
  phone: '',
  code: '',
  password: '',
  inviteCode: '',
  agreed: false,
  captchaVerifyParam: ''
});

// const countryOptions = computed(() => [
//   { label: t('component.register.countries.cn'), value: '86', dialCode: '+86' },
//   { label: t('component.register.countries.hk'), value: '852', dialCode: '+852' },
//   { label: t('component.register.countries.mo'), value: '853', dialCode: '+853' },
//   { label: t('component.register.countries.tw'), value: '886', dialCode: '+886' },
//   { label: t('component.register.countries.us'), value: '1', dialCode: '+1' },
//   { label: t('component.register.countries.uk'), value: '44', dialCode: '+44' },
//   { label: t('component.register.countries.sg'), value: '65', dialCode: '+65' }
// ]);

const rules = computed<FormRules>(() => ({
  country: [{ required: true, message: t('component.register.validation.country'), trigger: 'change' }],
  email: [{
    validator: (_rule, value, callback) => {
      if (activeType.value !== 'email')
        return callback();
      if (!value)
        return callback(new Error(t('component.register.validation.emailRequired')));
      if (!/^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(value))
        return callback(new Error(t('component.register.validation.emailInvalid')));
      callback();
    },
    trigger: ['blur', 'change']
  }],
  phone: [{
    validator: (_rule, value, callback) => {
      if (activeType.value !== 'phone')
        return callback();
      if (!value)
        return callback(new Error(t('component.register.validation.phoneRequired')));
      if (!/^\d{5,15}$/.test(value))
        return callback(new Error(t('component.register.validation.phoneInvalid')));
      callback();
    },
    trigger: ['blur', 'change']
  }],
  code: [{ required: true, message: t('component.register.validation.code'), trigger: 'blur' }],
  password: [
    { required: true, message: t('component.register.validation.passwordRequired'), trigger: 'blur' },
    { min: 8, max: 12, message: t('component.register.validation.passwordLength'), trigger: 'blur' },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,12}$/,
      message: t('component.register.validation.passwordPattern'),
      trigger: 'blur'
    }
  ]
}));

function close() {
  emit('update:modelValue', false);
}

function resetForm() {
  Object.assign(form, {
    country: '',
    dialCode: '+86',
    email: '',
    phone: '',
    code: '',
    password: '',
    inviteCode: '',
    agreed: false,
    captchaVerifyParam: ''
  });
  formRef.value?.clearValidate();
}

function changeType(type: RegisterType) {
  resetForm();
  activeType.value = type;
  formRef.value?.clearValidate(['email', 'phone']);
}

function handleCountryChange(value: string) {
  const selected = countryOptions.value.find(item => item.value === value);
  if (selected)
    form.dialCode = selected.dialCode;
}
const config = useRuntimeConfig();
const aliyunCaptchaRef = ref<InstanceType<typeof aliyunCaptchaRef> | null>(null);
const sendCode = useDebounce(() => {
  countdown.value = 60;
  countdownTimer = setInterval(() => {
    countdown.value -= 1;
    if (countdown.value <= 0 && countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = undefined;
      // 60 秒结束，重新初始化阿里云验证码
      aliyunCaptchaRef.value?.reset();
    }
  }, 1000);
  if (activeType.value === 'phone') {
    sendCodeApi({ phone: form.phone, areaCode: form.country, captchaVerifyParam: form.captchaVerifyParam })
      .then((res: any) => {
        if (res.code === 200) {
          ElMessage({
            message: t('component.register.codeSent'),
            type: 'success'
          });
        }
        else {
          ElMessage(res.msg || t('component.register.codeSendFailed'));
        }
      })
      .catch((err) => {
        ElMessage(err.msg || t('component.register.codeSendFailed'));
        countdownTimer = undefined;
        countdown.value = 0;
      });
  }
  else {
    sendEmailApi({ email: form.email, captchaVerifyParam: form.captchaVerifyParam })
      .then((res: any) => {
        if (res.code === 200) {
          ElMessage({
            message: t('component.register.emailCodeSent'),
            type: 'success'
          });
        }
        else {
          ElMessage(res.msg || t('component.register.codeSendFailed'));
        }
      });
  }
}, 500);
async function handleSendCode() {
  if (countdown.value > 0)
    return;
  formRef.value?.validateField(activeType.value === 'email' ? 'email' : 'phone', (valid) => {
    if (!valid)
      return;
    // 主动弹出阿里云验证码
    aliyunCaptchaRef.value?.show();
  });
}
async function handleCaptchaSuccess(captchaVerifyParam: string) {
  form.captchaVerifyParam = captchaVerifyParam;
  sendCode();
}

async function handleSubmit() {
  if (!formRef.value)
    return;
  const valid = await formRef.value.validate().catch(() => false);
  if (!valid)
    return;
  if (!form.agreed)
    return;

  if (activeType.value === 'phone') {
    const params: any = {
      phone: form.phone,
      password: form.password,
      areaCode: form.country,
      code: form.code,
      invitationCode: form.inviteCode
    };
    codeRegisterApi(params)
      .then((res: any) => {
        if (res.code === 200) {
          ElMessage.info(res.msg);
          resetForm();
          successVisible.value = false;
        }
        else {
          ElMessage.info(res.msg);
        }
      })
      .catch((error) => {
        ElMessage.info(error.msg);
      });
  }
  else {
    const params = {
      email: form.email,
      password: form.password,
      code: form.code,
      invitationCode: form.inviteCode
    };
    codeEmailApi(params)
      .then((res: any) => {
        if (res.code === 200) {
          ElMessage.info(res.msg);
          resetForm();
          successVisible.value = false;
        }
        else {
          ElMessage.info(res.msg);
        }
      })
      .catch((error) => {
        ElMessage.info(error.msg);
      });
  }
}

function showSuccess() {
  successVisible.value = true;
}

function closeSuccess() {
  successVisible.value = true;
  close();
}

onBeforeUnmount(() => {
  if (countdownTimer)
    clearInterval(countdownTimer);
});

defineExpose({ showSuccess });
const qrCode = ref({
  android: '',
  ios: ''
});
const { generateQRCode } = useQRCode();
onMounted(async () => {
  const config = useRuntimeConfig();
  qrCode.value.android = await generateQRCode(config.public.NUXT_PUBLIC_ANDROID_URL);
  qrCode.value.ios = await generateQRCode(config.public.NUXT_PUBLIC_IOS_URL);
});
const frequencyVisible = ref(false);
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      document.body.style.overflow = 'hidden'; // 注意是 hidden，不是 hide
      successVisible.value = true;
      resetForm();
    }
    else {
      document.body.style.overflow = '';
    }
  }
);
const showPrivacy = ref(false);
const code = ref(1);
function handlePrivacy(agreementCode: number) {
  code.value = agreementCode;
  showPrivacy.value = true;
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="macro-register"
    >
      <PolicyDialog
        v-model="showPrivacy"
        :code="code"
      />
      <div
        class="macro-register__mask"
        @click.self="close"
      >
        <section
          class="register-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-title"
        >
          <button
            class="register-card__close"
            type="button"
            :aria-label="t('component.register.close')"
            @click="close"
          >
            <SvgIcon
              name="form-close"
              size="20rem"
            />
          </button>

          <template v-if="successVisible">
            <header class="register-header">
              <h2 id="register-title">
                {{ t('component.register.title') }}
              </h2>
              <p class="register-header__benefit">
                <span class="benefit-icon"><NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/form-start.webp"
                /></span>
                {{ t('component.register.benefit') }}
              </p>
              <div class="register-tabs">
                <button
                  type="button"
                  :class="{ active: activeType === 'email' }"
                  @click="changeType('email')"
                >
                  {{ t('component.register.emailTab') }}
                </button>
                <button
                  type="button"
                  :class="{ active: activeType === 'phone' }"
                  @click="changeType('phone')"
                >
                  {{ t('component.register.phoneTab') }}
                </button>
              </div>
            </header>

            <el-form
              ref="formRef"
              :model="form"
              :rules="rules"
              label-position="top"
              class="register-form"
            >
              <el-form-item
                :label="activeType === 'email'
                  ? t('component.register.documentCountry')
                  : t('component.register.residenceCountry')"
                prop="country"
              >
                <el-select
                  v-model="form.country"
                  class="form-control"
                  :placeholder="activeType === 'email'
                    ? t('component.register.documentCountryPlaceholder')
                    : t('component.register.residenceCountryPlaceholder')"
                  filterable
                  placement="bottom-start"
                  :popper-style="{ zIndex: 3001 }"
                  @change="handleCountryChange"
                >
                  <el-option
                    v-for="item in countryOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>

              <el-form-item
                v-if="activeType === 'email'"
                :label="t('component.register.email')"
                prop="email"
              >
                <el-input
                  v-model="form.email"
                  class="form-control"
                  :placeholder="t('component.register.email')"
                />
              </el-form-item>

              <el-form-item
                v-else
                :label="t('component.register.phone')"
                prop="phone"
              >
                <div class="phone-row">
                  <el-select
                    v-model="form.dialCode"
                    class="dial-code-select"
                    placement="bottom-start"
                    :popper-style="{ zIndex: 3001 }"
                    :validate-event="false"
                  >
                    <el-option
                      v-for="item in countryOptions"
                      :key="item.value"
                      class="pc-phone-input"
                      :label="item.dialCode"
                      :value="item.value"
                    >
                      <span style="float: left">{{ item.label }}</span>
                      <span
                        style="
                          float: right;
                          color: var(--el-text-color-secondary);
                          font-size: 13rem;
                        "
                      >
                        {{ item.dialCode }}
                      </span>
                    </el-option>
                  </el-select>
                  <el-input
                    v-model="form.phone"
                    class="form-control phone-input"
                    :placeholder="t('component.register.phonePlaceholder')"
                  />
                </div>
              </el-form-item>

              <el-form-item
                :label="t('component.register.code')"
                prop="code"
              >
                <div class="code-row">
                  <el-input
                    v-model="form.code"
                    class="form-control"
                    :placeholder="t('component.register.codePlaceholder')"
                  />
                  <el-button
                    class="send-code"
                    native-type="button"
                    :disabled="countdown > 0"
                    @click="handleSendCode"
                  >
                    {{ countdown > 0 ? `${countdown}s` : t('component.register.getCode') }}
                  </el-button>
                </div>
              </el-form-item>

              <el-form-item
                :label="t('component.register.password')"
                prop="password"
              >
                <el-input
                  v-model="form.password"
                  class="form-control"
                  :type="passwordVisible ? 'text' : 'password'"
                  :placeholder="t('component.register.passwordPlaceholder')"
                >
                  <template #suffix>
                    <button
                      class="password-toggle"
                      type="button"
                      @click="passwordVisible = !passwordVisible"
                    >
                      <el-icon><View v-if="passwordVisible" /><Hide v-else /></el-icon>
                    </button>
                  </template>
                </el-input>
              </el-form-item>

              <el-form-item class="invite-item">
                <template #label>
                  <button
                    class="invite-label"
                    type="button"
                    @click="inviteExpanded = !inviteExpanded"
                  >
                    {{ t('component.register.inviteCode') }}
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/arrow-drop.webp"
                      :class="{ rotated: !inviteExpanded }"
                      style="width: 14rem;"
                    />
                  </button>
                </template>
                <el-input
                  v-if="inviteExpanded"
                  v-model="form.inviteCode"
                  class="form-control"
                  :placeholder="t('component.register.invitePlaceholder')"
                />
              </el-form-item>

              <div class="agreement-row">
                <el-checkbox v-model="form.agreed">
                  <span>{{ t('component.register.agreePrefix') }}</span>
                </el-checkbox>
                <button
                  type="button"
                  class="text-link"
                  @click="handlePrivacy(1)"
                >
                  {{ t('component.register.terms') }}
                </button>
                <span>{{ t('component.register.and') }}</span>
                <button
                  type="button"
                  class="text-link"
                  @click="handlePrivacy(2)"
                >
                  {{ t('component.register.privacy') }}
                </button>
              </div>

              <el-button
                class="submit-button"
                type="primary"
                :disabled="!form.agreed"
                @click="handleSubmit"
              >
                {{ t('component.register.createAccount') }}
              </el-button>
            </el-form>

            <div
              v-if="false"
              class="social-divider"
            >
              <span>{{ t('component.register.socialDivider') }}</span>
            </div>
            <div
              v-if="false"
              class="social-login"
            >
              <button
                type="button"
                :aria-label="t('component.register.googleLogin')"
                @click="emit('social-login', 'google')"
              >
                <span class="google-mark"><NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/google-form.webp"
                /></span>
              </button>
              <button
                type="button"
                :aria-label="t('component.register.appleLogin')"
                @click="emit('social-login', 'apple')"
              >
                <span class="apple-mark"><NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/apple-form.webp"
                /></span>
              </button>
            </div>
          </template>

          <div
            v-else
            class="success-content"
          >
            <h2>{{ t('component.register.successTitle') }}</h2>
            <p>{{ t('component.register.successDescription') }}</p>
            <button
              type="button"
              class="later-button"
              @click="closeSuccess"
            >
              {{ t('component.register.acknowledge') }}
            </button>
          </div>
        </section>
      </div>
      <div
        v-if="frequencyVisible"
        class="frequency-dialog"
      >
        <div class="frequency-dialog__content">
          <h3>{{ t('component.register.tip') }}</h3>

          <p>{{ t('component.register.frequencyWarning') }}</p>

          <button
            type="button"
            @click="frequencyVisible = false"
          >
            {{ t('component.register.acknowledge') }}
          </button>
        </div>
      </div>
      <!-- 阿里云验证码组件 -->
      <AliyunCaptcha
        ref="aliyunCaptchaRef"
        :region="config.public.aliyunCaptchaRegion"
        :prefix="config.public.aliyunCaptchaPrefix"
        :scene-id="config.public.aliyunCaptchaSceneId"
        @success="handleCaptchaSuccess"
        @fail="(result) => console.error(t('component.register.captchaFailed'), result)"
        @error="(error) => ElMessage.error(error.message)"
      />
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.frequency-dialog {
  position: fixed;
  z-index: 9999;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rem;
  background: rgb(5 18 39 / 45%);
  backdrop-filter: blur(6rem);

  &__content {
    box-sizing: border-box;
    width: 100%;
    max-width: 460rem;
    padding: 20rem 20rem 30rem;
    border-radius: 20rem;
    background: #ffffff;
    box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
    text-align: center;

    h3 {
      margin-bottom: 20rem;
      color: #00245e;
      font-size: 28rem;
      font-weight: 600;
    }

    p {
      color: #040e2c;
      font-size: 20rem;
      font-weight: 500;
    }

    button {
      margin-top: 30rem;
      width: 156rem;
      max-width: 100%;
      height: 46rem;
      border: 0;
      border-radius: 8rem;
      background: #00245e;
      color: #fff;
      font-size: 20rem;
      cursor: pointer;

      &:hover {
        background: #12498e;
      }
    }
  }
}

.macro-register {
  --register-primary: #00245e;
  --register-text: #18243b;
  --register-muted: #858b98;
  --register-border: #c9c9c9;
  position: relative;
  z-index: 100;

  &__mask {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24rem;
    background: rgb(5 18 39 / 42%);
    backdrop-filter: blur(7rem);
    overflow-y: auto;
  }
}

.register-card {
  position: relative;
  box-sizing: border-box;
  width: 520rem;
  max-width: 100%;
  min-height: 0;
  padding: 33rem;
  border-radius: 18rem;
  background: #fff;
  color: var(--register-text);
  box-shadow: 0 12rem 48rem rgb(0 0 0 / 16%);

  &__close {
    position: absolute;
    top: 12rem;
    right: 12rem;
    border: 0;
    background: transparent;
    color: #7d8490;
    cursor: pointer;
  }
}

.register-header {
  text-align: center;

  h2 {
    margin: 0;
    color: #101b32;
    font-size: 40rem;
    font-weight: 600;
  }

  &__benefit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6rem;
    margin: 2rem 0 18rem;
    color: #737b8b;
    font-size: 16rem;
  }
}

.benefit-icon {
  width: 26rem;
  height: 26rem;
}

.register-tabs {
  display: flex;
  justify-content: center;
  gap: 16rem;
  margin-bottom: 22rem;

  button {
    min-width: 110rem;
    height: 36rem;
    padding: 0 10rem;
    border: 0;
    border-radius: 8rem;
    background: transparent;
    color: #1b263b;
    font-size: 16rem;
    cursor: pointer;
    transition:
      background 0.2s,
      color 0.2s;

    &.active {
      background: var(--register-primary);
      color: #fff;
    }
  }
}

.register-form {
  :deep(.el-form-item) {
    margin-bottom: 14rem;
  }

  :deep(.el-form-item__label) {
    height: auto;
    margin-bottom: 12rem;
    padding: 0;
    color: #040e2c;
    font-size: 16rem;
    font-weight: 500;
    line-height: 20rem;
  }

  :deep(.el-form-item__content) {
    line-height: normal;
  }

  :deep(.el-input__wrapper),
  :deep(.el-select__wrapper) {
    min-height: 42rem;
    height: 42rem;
    padding: 0 12rem;
    border-radius: 7rem;
    box-shadow: 0 0 0 1rem var(--register-border) inset;
  }

  :deep(.el-input__inner),
  :deep(.el-select__placeholder),
  :deep(.el-select__selected-item) {
    color: #30394b;
    font-size: 16rem;
    height: auto;
    line-height: 1.2;
  }

  :deep(.el-input__wrapper.is-focus),
  :deep(.el-select__wrapper.is-focused) {
    box-shadow: 0 0 0 1rem var(--register-primary) inset;
  }

  :deep(.el-form-item__error) {
    padding-top: 2rem;
    font-size: 12rem;
  }
}

.form-control {
  width: 100%;
}

.phone-row,
.code-row {
  display: flex;
  width: 100%;
  gap: 10rem;
}

.dial-code-select {
  width: 112rem;
  flex: 0 0 112rem;
}

.phone-input {
  flex: 1;
  min-width: 0;
}

.code-row {
  .form-control {
    min-width: 0;
    flex: 1;
  }
}

.send-code {
  flex: 0 0 96rem;
  height: 42rem;
  padding: 0 8rem;
  border: 0;
  border-radius: 7rem;
  background: var(--register-primary);
  color: #fff;
  font-size: 13rem;

  &:hover,
  &:focus {
    background: #123d79;
    color: #fff;
  }

  &:disabled {
    background: #9aa8bf;
    color: #fff;
  }
}

.password-toggle {
  display: inline-flex;
  align-items: center;
  border: 0;
  background: transparent;
  color: #9298a2;
  cursor: pointer;
}

.invite-item {
  :deep(.el-form-item__label) {
    margin-bottom: 12rem;
  }
}

.invite-label {
  display: inline-flex;
  align-items: center;
  gap: 6rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: #040e2c;
  font-size: 16rem;
  font-weight: 600;
  cursor: pointer;

  .el-icon {
    transition: transform 0.2s;
  }

  .rotated {
    transform: rotate(180deg);
  }
}

.agreement-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 20rem;
  color: #040e2c;
  font-size: 16rem;

  :deep(.el-checkbox) {
    --el-checkbox-input-width: 16rem;
    --el-checkbox-input-height: 16rem;
    height: auto;
    margin-right: 2rem;
  }

  :deep(.el-checkbox__label) {
    padding-left: 6rem;
    color: #28344a;
    font-size: 16rem;
  }
}

.text-link {
  padding: 0;
  border: 0;
  background: transparent;
  color: #00245e;
  font-size: 16rem;
  cursor: pointer;
  margin-inline: 4rem;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-style: dotted;
  /* 控制虚线的粗细 */
  text-decoration-thickness: 2rem;
  /* 控制虚线与文字的间距 */
  text-underline-offset: 5rem;
  /* 颜色可以根据你的 UI 调整 */
  text-decoration-color: #1a428a;
}

.submit-button {
  width: 100%;
  height: 56rem;
  border: 0;
  border-radius: 8rem;
  background: rgba(0, 36, 94, 0.7);
  color: #fff;
  font-size: 20rem;
  font-weight: 500;

  &:hover,
  &:focus {
    background: var(--register-primary);
    color: #fff;
  }

  &:disabled {
    background: #506b94;
    color: #fff;
    opacity: 0.88;
  }
}

.social-divider {
  display: flex;
  align-items: center;
  gap: 16rem;
  margin: 16rem 0;
  color: #040e2c;
  font-size: 16rem;
  white-space: nowrap;
  font-family: PingFang SC-Regular;

  &::before,
  &::after {
    height: 1rem;
    flex: 1;
    background: #e4e5e8;
    content: '';
  }
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 130rem;

  button {
    display: grid;
    width: 42rem;
    height: 42rem;
    place-items: center;
    cursor: pointer;
  }
}

.google-mark {
  color: #4285f4;
  font-size: 24rem;
  font-weight: 700;
}

.apple-mark {
  color: #111;
  font-size: 20rem;
}

.success-content {
  text-align: center;

  h2 {
    color: #101b32;
    font-size: 40rem;
    font-weight: 700;
  }

  > p {
    margin-top: 32rem;
    color: #737b8b;
    font-size: 18rem;
    line-height: 1.4;
  }
}

.later-button {
  margin-top: 32rem;
  padding: 9rem 38rem;
  border-radius: 8rem;
  background: #00245e;
  color: #fff;
  font-size: 20rem;
  cursor: pointer;
}

@media (max-width: 750px) {
  .macro-register__mask {
    padding: 16rem;
    height: 100vh;
    padding-top: 100rem;
  }
  .register-card {
    width: 358rem;
    padding: 20rem 16rem;
  }
  .register-header h2 {
    font-size: 26rem;
    line-height: 36rem;
  }
  .register-header__benefit {
    font-size: 12rem;
    margin: 0 0 12rem;
  }
  .benefit-icon {
    width: 16rem;
    height: 16rem;
  }
  .register-tabs {
    gap: 12rem;
    margin-bottom: 19rem;
  }
  .register-tabs button {
    min-width: 76rem;
    height: 26rem;
    font-size: 12rem;
    padding-block: 4rem;
    border-radius: 6rem;
  }
  .register-form {
    :deep(.el-form-item__label) {
      font-size: 12rem;
      line-height: 17rem;
      margin-bottom: 8rem;
    }
    :deep(.el-input__wrapper),
    :deep(.el-select__wrapper) {
      min-height: 36rem;
      height: 36rem;
      padding: 0 12rem;
      border-radius: 6rem;
    }
    :deep(.el-form-item) {
      margin-bottom: 12rem;
    }
    :deep(.el-form-item__error) {
      padding-top: 0rem;
      font-size: 10rem;
    }
    :deep(.el-input__inner),
    :deep(.el-select__placeholder),
    :deep(.el-select__selected-item) {
      font-size: 12rem;
    }
  }
  .send-code {
    height: 36rem;
    border-radius: 6rem;
    font-size: 12rem;
  }
  .invite-label {
    font-size: 12rem;
    gap: 0;
    font-weight: 500;
    img {
      width: 12rem !important;
    }
  }
  .agreement-row {
    margin-bottom: 12rem;
    font-size: 12rem;
    :deep(.el-checkbox__label) {
      font-size: 12rem;
    }
  }
  .text-link {
    font-size: 12rem;
    color: #00245e;
  }
  .submit-button {
    height: 36rem;
    border-radius: 6rem;
    font-size: 12rem;
    font-weight: 500;
  }
  .social-divider {
    margin-block: 12rem;
    gap: 8rem;
    font-size: 12rem;
  }
  .social-login button {
    width: 30rem;
    height: 30rem;
  }
  .success-content {
    > p {
      font-size: 12rem;
    }
  }
}
</style>

<style>
.pc-phone-input {
  width: 454rem;
}
.el-select-dropdown__item {
  padding: 10rem 16rem;
  height: 42rem;
  font-size: 16rem;
  line-height: 22rem;
}
.el-select-dropdown__wrap {
  max-height: 274rem;
}
@media (max-width: 750px) {
  .pc-phone-input {
    width: 326rem;
  }
  .el-select-dropdown__item {
    padding: 5rem 16rem;
    height: 34rem;
    font-size: 14rem;
    line-height: 17rem;
  }
}
</style>
