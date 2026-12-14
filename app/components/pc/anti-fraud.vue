<script lang="ts" setup>
const config = useRuntimeConfig();
const { t } = useI18n();

async function copyText(text: string) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
    else if (!copyTextWithFallback(text)) {
      throw new Error(t('antiFraud.copy.unsupported'));
    }

    ElMessage({
      message: t('antiFraud.copy.success'),
      type: 'success'
    });
  }
  catch (err) {
    console.error(t('antiFraud.copy.errorLog'), err);
    ElMessage.error(t('antiFraud.copy.error'));
  }
}

function copyTextWithFallback(text: string) {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function')
    return false;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand('copy');
  }
  finally {
    textarea.remove();
  }
}
const { toService } = useToLink();
</script>

<template>
  <main class="anti-fraud">
    <section class="s1">
      <div class="s1-container">
        <h1 class="banner-title">
          {{ t('antiFraud.hero.title') }}
        </h1>
        <p class="s1-desc">
          {{ t('antiFraud.hero.description') }}
        </p>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <h2 class="h2">
          {{ t('antiFraud.statement.title') }}
        </h2>
        <p class="s2-desc">
          {{ t('antiFraud.statement.description') }}
        </p>
        <div class="s2-content">
          <h3 class="s2-title">
            {{ t('antiFraud.statement.heading') }}
          </h3>
          <div class="s2-li">
            {{ t('antiFraud.statement.item1Prefix') }}
            <span>{{ t('antiFraud.statement.item1Highlight') }}</span>
            {{ t('antiFraud.statement.item1Suffix') }}
          </div>
          <div class="s2-li">
            {{ t('antiFraud.statement.item2Prefix') }}
            <span>{{ t('antiFraud.statement.item2Highlight') }}</span>
            {{ t('antiFraud.statement.item2Suffix') }}
          </div>
          <div class="s2-li">
            {{ t('antiFraud.statement.item3Prefix') }}
            <span>{{ t('antiFraud.statement.item3Highlight') }}</span>
            {{ t('antiFraud.statement.item3Suffix') }}
          </div>
          <div class="s2-li">
            {{ t('antiFraud.statement.item4Prefix') }}
            <span>{{ t('antiFraud.statement.item4Highlight') }}</span>
            {{ t('antiFraud.statement.item4Suffix') }}
          </div>
          <div class="s2-li">
            {{ t('antiFraud.statement.item5Prefix') }}
            <span>{{ t('antiFraud.statement.item5Highlight') }}</span>
            {{ t('antiFraud.statement.item5Suffix') }}
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <h2 class="h2">
          {{ t('antiFraud.methods.title') }}
        </h2>
        <p class="s3-desc">
          {{ t('antiFraud.methods.description') }}
        </p>
        <div class="s3-list">
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-3-img1.webp"
            />
            <div class="s3-item-text">
              <h3 class="s3-item-title">
                {{ t('antiFraud.methods.items.customer.title') }}
              </h3>
              <p class="s3-item-desc">
                {{ t('antiFraud.methods.items.customer.description') }}
              </p>
              <p class="s3-item-info">
                {{ t('antiFraud.methods.items.customer.notice') }}
              </p>
            </div>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-3-img2.webp"
            />
            <div class="s3-item-text">
              <h3 class="s3-item-title">
                {{ t('antiFraud.methods.items.app.title') }}
              </h3>
              <p class="s3-item-desc">
                {{ t('antiFraud.methods.items.app.description') }}
              </p>
              <p class="s3-item-info">
                {{ t('antiFraud.methods.items.app.notice') }}
              </p>
            </div>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-3-img3.webp"
            />
            <div class="s3-item-text">
              <h3 class="s3-item-title">
                {{ t('antiFraud.methods.items.signals.title') }}
              </h3>
              <p class="s3-item-desc">
                {{ t('antiFraud.methods.items.signals.description') }}
              </p>
              <p class="s3-item-info">
                {{ t('antiFraud.methods.items.signals.notice') }}
              </p>
            </div>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-3-img4.webp"
            />
            <div class="s3-item-text">
              <h3 class="s3-item-title">
                {{ t('antiFraud.methods.items.yield.title') }}
              </h3>
              <p class="s3-item-desc">
                {{ t('antiFraud.methods.items.yield.description') }}
              </p>
              <p class="s3-item-info">
                {{ t('antiFraud.methods.items.yield.notice') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w1200">
        <h2 class="h2">
          {{ t('antiFraud.channels.title') }}
        </h2>
        <p class="s4-desc">
          {{ t('antiFraud.channels.description') }}
        </p>
        <div class="s4-text">
          <h4 class="s4-text-title">
            {{ t('antiFraud.channels.uniquenessTitle') }}
          </h4>
          <p class="s4-text-desc">
            {{ t('antiFraud.channels.uniquenessDescription') }}
          </p>
        </div>
        <div class="s4-list">
          <div class="s4-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-4-img1.webp"
            />
            <div class="s4-item-text">
              <h4 class="s4-item-title">
                {{ t('antiFraud.channels.website.title') }}
              </h4>
              <p class="s4-item-desc">
                www.macrobullion.com
              </p>
            </div>
            <button
              class="s4-item-btn"
              @click="copyText(config.public.NUXT_PUBLIC_SITE_URL)"
            >
              {{ t('antiFraud.channels.website.action') }}
            </button>
          </div>
          <!-- <div class="s4-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-4-img2.webp"
            />
            <h4 class="s4-item-title">
              {{ t('antiFraud.channels.service.title') }}
            </h4>
            <p class="s4-item-desc">
              {{ t('antiFraud.channels.service.description') }}
            </p>
            <button
              class="s4-item-btn"
              @click="toService"
            >
              {{ t('antiFraud.channels.service.action') }}
            </button>
          </div> -->
          <div class="s4-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-4-img3.webp"
            />
            <div class="s4-item-text">
              <h4 class="s4-item-title">
                {{ t('antiFraud.channels.email.title') }}
              </h4>
              <p class="s4-item-desc">
                support@macromkts.com
              </p>
            </div>
            <button
              class="s4-item-btn"
              @click="copyText('support@macromkts.com')"
            >
              {{ t('antiFraud.channels.email.action') }}
            </button>
          </div>
        </div>
        <div class="s4-bottom">
          <h3 class="s4-bottom-title">
            {{ t('antiFraud.channels.rulePrefix') }}
            <span>{{ t('antiFraud.channels.ruleHighlight') }}</span>
          </h3>
          <div class="s4-bottom-desc">
            <span>{{ t('antiFraud.channels.securityHighlight') }}</span>
            {{ t('antiFraud.channels.securityDescription') }}
          </div>
        </div>
        <p class="s4-info">
          <span>{{ t('antiFraud.channels.warningHighlight') }}</span>{{ t('antiFraud.channels.warningDescription') }}
        </p>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.anti-fraud {
  background: #f8f8f8;
  padding-top: 64rem;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      padding-top: 179rem;
      padding-left: 159rem;
      .banner-title {
        color: #fff;
        white-space: pre-line;
      }
      .s1-desc {
        margin-top: 50rem;
        width: 840rem;
        opacity: 0.7;
        font-size: 28rem;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s2 {
    padding: 100rem 0;
    text-align: center;
    background-color: #fff;
    .s2-desc {
      margin-top: 16rem;
      opacity: 0.7;
      color: #040e2c;
      font-size: 16rem;
      font-family: PingFang SC-Regular;
    }
    .s2-content {
      margin-top: 50rem;
      border-radius: 16rem;
      box-shadow: 0px 0px 36px 0px rgba(201, 201, 201, 0.2);
      background-color: #fff;
      padding: 50rem 100rem 100rem;
      .s2-title {
        color: #00245e;
        font-size: 32rem;
        font-weight: 600;
        margin-bottom: 50rem;
      }
      .s2-li {
        font-size: 16rem;
        color: #4f566b;
        font-family: PingFang SC-Regular;
        margin-bottom: 12rem;
        text-align: left;
        &:last-child {
          margin-bottom: 0;
        }
        span {
          color: #040e2c;
          font-weight: 500;
        }
      }
    }
  }
  .s3 {
    padding: 100rem 0;
    text-align: center;
    .s3-desc {
      margin-top: 16rem;
      font-size: 16rem;
      font-family: PingFang SC-Regular;
      color: #4f566b;
    }
    .s3-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30rem 36rem;

      .s3-item {
        padding: 36rem 26rem;
        border-radius: 16rem;
        background: #fff;
        display: flex;
        align-items: center;
        gap: 22rem;
        text-align: left;
        img {
          width: 146rem;
          flex-shrink: 0;
        }
        .s3-item-text {
          align-self: stretch;
          display: flex;
          flex-direction: column;
        }
        .s3-item-title {
          font-weight: 500;
          font-size: 28rem;
          color: #040e2c;
        }
        .s3-item-desc {
          margin-block: 16rem 26rem;
          font-size: 16rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
        }
        .s3-item-info {
          margin-top: auto;

          color: #00245e;
          font-size: 16rem;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
  .s4 {
    padding-block: 100rem;
    text-align: center;
    .s4-desc {
      margin-top: 16rem;
      font-size: 16rem;
      color: #4f566b;
    }
    .s4-text {
      margin-top: 50rem;
      padding: 32rem 32rem 47rem;
      border-radius: 16rem;
      background: #ffffff;
      box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.1);
      .s4-text-title {
        font-size: 20rem;
        font-weight: 600;
        color: #040e2c;
      }
      .s4-text-desc {
        margin-top: 16rem;
        color: #4f566b;
        font-size: 16rem;
        font-family: PingFang SC-Regular;
      }
    }
    .s4-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 50rem;
      .s4-item {
        padding: 32rem 50rem;
        background: #fff;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.1);
        border-radius: 20rem;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        gap: 20rem;
        .s4-item-text {
          text-align: left;
        }
        img {
          width: 50rem;
        }
        .s4-item-title {
          font-weight: 600;
          font-size: 20rem;
          color: #040e2c;
        }
        .s4-item-desc {
          margin-top: 10rem;
          color: #00245e;
          font-family: PingFang SC-Regular;
        }
        .s4-item-btn {
          margin-left: auto;
          min-width: 130rem;
          color: #00245e;
          padding-block: 10rem;
          outline: 1rem solid #00245e;
          border-radius: 8rem;
          font-size: 16rem;
          &:hover {
            background: #00245e;
            color: #fff;
          }
        }
      }
    }
    .s4-bottom {
      margin-top: 50rem;
      background: #f3f6fb;
      border-radius: 20rem;
      outline: 1rem solid #00245e;
      padding: 37rem 20rem;
      .s4-bottom-title {
        font-size: 28rem;
        font-weight: 600;
        color: #040e2c;
        span {
          color: #00245e;
        }
      }
      .s4-bottom-desc {
        margin-top: 16rem;
        color: #4f566b;
        span {
          color: #00245e;
          font-weight: 500;
        }
      }
    }
    .s4-info {
      margin-top: 30rem;
      font-size: 20rem;
      color: #4f566b;
      font-weight: 500;
      span {
        color: #00245e;
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .anti-fraud {
    .s1 {
      .s1-container {
        padding-top: 110rem;
        .banner-title {
          width: 800rem;
        }
      }
    }
  }
}
</style>
