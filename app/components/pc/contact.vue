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
        <div class="w1200">
          <h1 class="banner-title">
            {{ t('contactPage.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('contactPage.description') }}
          </p>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/contact-1-bg.webp"
        />
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <div class="s3-content">
          <div class="s3-left">
            <div class="s3-left-tag">
              {{ t('contactPage.title') }}
            </div>
            <h3 class="s3-left-title">
              {{ t('contactPage.s3title') }}
            </h3>
            <div class="s3-left-content">
              <div class="s3-left-top">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/contact-2-img2.webp"
                />
                <div class="s3-left-text">
                  <h5 class="s3-left-email">
                    {{ t('contactPage.email.title') }}
                  </h5>
                  <p class="s3-left-desc">
                    {{ t('contactPage.s3leftdesc') }}
                  </p>
                </div>
              </div>
              <div class="s3-left-ul">
                <div class="s3-left-li">
                  <div class="s3-left-li-label">
                    {{ t('contactPage.email.service') }}
                  </div>
                  <div class="s3-left-li-value">
                    cs@macrobullion.com
                  </div>
                </div>
                <div class="s3-left-li">
                  <div class="s3-left-li-label">
                    {{ t('contactPage.email.official') }}
                  </div>
                  <div class="s3-left-li-value">
                    support@macrogm.com
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            class="s3-right"
            :class="{ active: diagShow }"
          >
            <h3 class="s3-title">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/contact-2-icon1.webp"
              />
              {{ t('contactPage.form.title') }}
            </h3>
            <p class="s3-right-desc">
              {{ t('contactPage.s3rightdesc') }}
            </p>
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
            <div class="diag">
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
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.contact {
  padding-top: 64rem;
  padding-bottom: 100rem;
  background: #f8f8f8;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      padding-top: 160rem;
      .banner-title {
        color: #fff;
      }
      .s1-desc {
        margin-top: 16rem;
        width: 638rem;
        font-size: 24rem;
        opacity: 0.7;
      }
    }
  }
  .s3 {
    margin-top: 50rem;
    .s3-content {
      display: flex;
      gap: 50rem;
      .s3-left {
        width: 438rem;
        flex-shrink: 0;
        padding: 50rem;
        background: #00245e;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
        border-radius: 16rem;
        .s3-left-tag {
          font-size: 16rem;
          color: rgba(255, 255, 255, 0.7);
        }
        .s3-left-title {
          white-space: pre-line;
          margin-top: 8rem;
          font-weight: 600;
          font-size: 32rem;
          line-height: 42rem;
          color: #fff;
        }
        .s3-left-content {
          margin-top: 40rem;
          padding-top: 33rem;
          border-top: 1rem solid rgba(255, 255, 255, 0.2);
          .s3-left-top {
            display: flex;
            align-items: center;
            gap: 20rem;
            img {
              width: 62rem;
              flex-shrink: 0;
            }
            .s3-left-email {
              font-size: 20rem;
              font-weight: 500;
            }
            .s3-left-desc {
              margin-top: 4rem;
              color: rgba(255, 255, 255, 0.7);
              font-size: 14rem;
            }
          }
          .s3-left-ul {
            margin-top: 20rem;
            .s3-left-li {
              padding: 12rem 20rem;
              background: rgba(255, 255, 255, 0.1);
              border-radius: 6rem;
              margin-bottom: 12rem;
              display: flex;
              align-items: center;
              justify-content: space-between;
              .s3-left-li-label {
                color: rgba(255, 255, 255, 0.6);
                font-size: 16rem;
              }
              .s3-left-li-value {
                font-size: 16rem;
              }
              &:hover {
                background: #fff;
                .s3-left-li-label {
                  color: #00245e;
                }
                .s3-left-li-value {
                  color: #040e2c;
                }
              }
            }
          }
        }
      }
      .s3-right {
        position: relative;
        flex: 1;
        border-radius: 16rem;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
        background: #fff;
        padding: 50rem;
        .s3-title {
          display: flex;
          align-items: center;
          gap: 12rem;
          color: #00245e;
          font-weight: 600;
          font-size: 32rem;
          img {
            width: 32rem;
            flex-shrink: 0;
          }
        }
        .s3-right-desc {
          margin-top: 4rem;
          font-size: 16rem;
          color: #4f566b;
        }
        .form-content {
          margin-top: 32rem;
          .form-list {
            display: flex;
            gap: 32rem 40rem;
            justify-content: space-between;
            text-align: left;
            flex-wrap: wrap;

            .form-item {
              width: 280rem;

              .form-item-label {
                font-size: 20rem;
                color: #040e2c;
                margin-bottom: 12rem;
              }

              .form-item-input {
                input {
                  width: 100%;
                  border-radius: 6rem;
                  color: #4f566b;
                  background-color: #f3f6fb;
                  padding: 14rem 20rem;

                  &:focus {
                    outline: none;
                  }
                }
              }
              .form-item-warn {
                position: absolute;
                color: #f12e30;
                font-size: 14rem;
              }
              &:nth-last-child(2) {
                width: 100%;
              }

              &:last-child {
                width: 100%;

                .form-item-input {
                  textarea {
                    width: 100%;
                    border-radius: 6rem;
                    color: #4f566b;
                    background-color: #f3f6fb;
                    padding: 16rem 20rem;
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
            padding-block: 14rem;
            margin: 32rem auto 0;
            width: 170rem;
            border-radius: 51rem;
            background: #00245e;
            color: #fff;
            &:hover {
              background: #006cf6;
            }
          }
        }
        &.active {
          .diag {
            display: flex;
          }
        }
      }
    }
  }
}
.diag {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: none;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(8rem);
  border-radius: 16rem;

  .diag-content {
    max-width: 100%;
    min-width: 472rem;
    padding: 50rem 32rem 32rem;
    text-align: center;
    border-radius: 20rem;
    background: #f3f6fb;
    box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
    border: 1rem solid #00245e;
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
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .contact .s1 .s1-container {
    padding-top: 120rem;
  }
}
</style>
