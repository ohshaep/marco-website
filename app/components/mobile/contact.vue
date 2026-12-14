<script lang="ts" setup>
import { submitLeaveMessage } from '@/api/web';

const { t } = useI18n();
const name = ref('');
const telphone = ref('');
const issue = ref('');
const email = ref('');
const submitAttempted = ref(false);
const diagInfo = ref(t('contactPage.submitSuccess'));
const diagShow = ref(false);

const isNameValid = computed(() => Boolean(name.value.trim()));
const isPhoneValid = computed(() => {
  const phone = telphone.value.trim();
  const digitCount = phone.replace(/\D/g, '').length;

  return /^\+?[\d\s()-]+$/.test(phone) && digitCount >= 7 && digitCount <= 15;
});
const isEmailValid = computed(() => {
  const value = email.value.trim();
  const atIndex = value.indexOf('@');
  const domain = value.slice(atIndex + 1);

  return atIndex > 0
    && atIndex === value.lastIndexOf('@')
    && !/\s/.test(value)
    && domain.includes('.')
    && !domain.startsWith('.')
    && !domain.endsWith('.');
});
const isIssueValid = computed(() => {
  const length = issue.value.trim().length;

  return length >= 10 && length <= 500;
});

function postinfo() {
  submitAttempted.value = true;
  if (!isNameValid.value || !isPhoneValid.value || !isEmailValid.value || !isIssueValid.value)
    return;

  const data = {
    name: name.value.trim(),
    email: email.value.trim(),
    phone: telphone.value.trim(),
    issue: issue.value.trim()
  };
  submitLeaveMessage(data).then((response: any) => {
    diagInfo.value = response.msg || t('contactPage.submitSuccess');
    diagShow.value = true;
  });
}
</script>

<template>
  <main class="contact">
    <section class="s1">
      <div class="s1-container">
        <div class="w375">
          <h1 class="banner-title">
            {{ t('contactPage.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('contactPage.description') }}
          </p>
          <div class="s1-img">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/contact-1-img.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
        <div class="s2-list">
          <div class="s2-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/contact-2-img1.webp"
            />
            <div class="s2-item-desc">
              {{ t('contactPage.phone.title') }}
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <span>{{ t('contactPage.phone.label') }}</span>
                <span>(852) -35210383</span>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/contact-2-img2.webp"
            />
            <div class="s2-item-desc">
              {{ t('contactPage.email.title') }}
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <span>{{ t('contactPage.email.service') }}</span>
                <span>cs@macromkts.com</span>
              </div>
              <div class="s2-item-li">
                <span>{{ t('contactPage.email.official') }}</span>
                <span>support@macromkts.com</span>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/contact-2-img3.webp"
            />
            <div class="s2-item-desc">
              {{ t('contactPage.chat.title') }}
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <span>{{ t('contactPage.chat.label') }}</span>
                <span>(852) -35210383</span>
              </div>
            </div>
          </div>
        </div>
        <h3 class="s2-title">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/contact-2-icon1.webp"
          />{{ t('contactPage.form.title') }}
        </h3>
        <div class="form-content">
          <div class="form-list">
            <div class="form-item">
              <div class="form-item-label">
                {{ t('contactPage.form.nameLabel') }}
              </div>
              <div class="form-item-input">
                <input
                  v-model="name"
                  type="text"
                  :placeholder="t('contactPage.form.namePlaceholder')"
                >
              </div>
              <p
                v-if="submitAttempted && !isNameValid"
                class="form-item-warn"
              >
                {{ t('contactPage.form.nameWarning') }}
              </p>
            </div>
            <div class="form-item">
              <div class="form-item-label">
                {{ t('contactPage.form.phoneLabel') }}
              </div>
              <div class="form-item-input">
                <input
                  v-model="telphone"
                  type="text"
                  :placeholder="t('contactPage.form.phonePlaceholder')"
                >
              </div>
              <p
                v-if="submitAttempted && !isPhoneValid"
                class="form-item-warn"
              >
                {{ t('contactPage.form.phoneWarning') }}
              </p>
            </div>
            <div class="form-item">
              <div class="form-item-label">
                {{ t('contactPage.form.emailLabel') }}
              </div>
              <div class="form-item-input">
                <input
                  v-model="email"
                  type="text"
                  :placeholder="t('contactPage.form.emailPlaceholder')"
                >
              </div>
              <p
                v-if="submitAttempted && !isEmailValid"
                class="form-item-warn"
              >
                {{ t('contactPage.form.emailWarning') }}
              </p>
            </div>
            <div class="form-item">
              <div class="form-item-label">
                {{ t('contactPage.form.issueLabel') }}
              </div>
              <div class="form-item-input">
                <textarea
                  v-model="issue"
                  :placeholder="t('contactPage.form.issuePlaceholder')"
                  rows="6"
                />
              </div>
              <p
                v-if="submitAttempted && !isIssueValid"
                class="form-item-warn"
              >
                {{ t('contactPage.form.issueWarning') }}
              </p>
            </div>
          </div>
          <button
            class="button"
            @click="postinfo"
          >
            {{ t('contactPage.form.submit') }}
          </button>
        </div>
      </div>
    </section>
    <teleport to="body">
      <div
        v-if="diagShow"
        class="diag"
      >
        <div class="diag-content">
          <div class="diag-title">
            {{ diagInfo }}
          </div>
          <button
            class="diag-btn"
            @click="diagShow = false"
          >
            {{ t('contactPage.form.confirm') }}
          </button>
        </div>
      </div>
    </teleport>
  </main>
</template>

<style scoped lang="scss">
.contact {
  background: #f8f8f8;
  .s1 {
    padding: 32rem 0 50rem;
    background: linear-gradient(180deg, #001232 0%, #011746 100%);
    text-align: center;
    .s1-container {
      .banner-title {
        color: #fff;
        font-size: 24rem;
        line-height: 34rem;
      }
      .s1-desc {
        margin-top: 6rem;
        font-size: 14rem;
        opacity: 0.7;
        padding-inline: 8rem;
      }
      .s1-img {
        margin-top: 40rem;
        width: 173rem;
        margin-inline: auto;
      }
    }
  }
  .s2 {
    padding-block: 32rem;
    .s2-list {
      display: flex;
      flex-direction: column;
      gap: 20rem;
      .s2-item {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        padding: 16rem 12rem;
        border-radius: 12rem;
        background: #ffffff;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.2);
        img {
          width: 40rem;
          flex-shrink: 0;
        }
        .s2-item-desc {
          font-weight: 500;
          font-size: 16rem;
          color: #040e2c;
          margin-left: 12rem;
        }
        .s2-item-ul {
          width: 100%;
          margin-top: 16rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 12rem;
          width: 100%;
          .s2-item-li {
            padding: 12rem 16rem;
            display: flex;
            justify-content: space-between;
            font-weight: 500;
            font-size: 14rem;
            color: #4f566b;
            background: #f3f6fb;
            border-radius: 6rem;
          }
        }
      }
    }
    .s2-title {
      margin-top: 32rem;
      display: flex;
      align-items: center;
      gap: 6rem;
      color: #00245e;
      font-weight: 600;
      font-size: 16rem;
      img {
        width: 20rem;
        flex-shrink: 0;
      }
    }
    .form-content {
      margin-top: 32rem;
      border-radius: 12rem;
      padding: 16rem 12rem;
      background: #ffffff;
      box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);

      .form-list {
        display: flex;
        gap: 16rem;
        flex-direction: column;

        .form-item {
          .form-item-label {
            font-size: 16rem;
            color: #040e2c;
            margin-bottom: 12rem;
          }

          .form-item-input {
            input {
              width: 100%;
              border-radius: 6rem;
              color: #4f566b;
              background-color: #f3f6fb;
              padding: 12rem;
              font-size: 14rem;

              &:focus {
                outline: none;
              }
            }
          }
          .form-item-warn {
            margin-top: 4rem;
            color: #f12e30;
            font-size: 12rem;
          }

          &:last-child {
            width: 100%;

            .form-item-input {
              textarea {
                width: 100%;
                border-radius: 6rem;
                color: #4f566b;
                background-color: #f3f6fb;
                padding: 16rem;
                height: 160rem;
                resize: none;
                word-break: normal;

                &:focus {
                  outline: none;
                }
              }
            }
          }
        }
      }

      .button {
        display: block;
        padding-block: 10rem;
        margin: 20rem auto 0;
        width: 120rem;
        border-radius: 51rem;
        background: #00245e;
        color: #fff;
        font-size: 14rem;
      }
    }
  }
}
.diag {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24rem;
  background: rgba(4, 14, 44, 0.35);
  backdrop-filter: blur(8rem);

  .diag-content {
    max-width: 100%;
    padding: 50rem 90rem 32rem;
    text-align: center;
    border-radius: 20rem;
    background: #f3f6fb;
    box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
    border: 1px solid #00245e;
    .diag-title {
      font-size: 20rem;
      color: #040e2c;
      font-weight: 500;
    }
    .diag-btn {
      padding-block: 12rem;
      margin-top: 40rem;
      width: 130rem;
      margin-inline: auto;
      border-radius: 51rem;
      background: #00245e;
      &:hover {
        background: #006cf6;
      }
    }
  }
}
</style>
