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
          src="https://jyweb.hdbtkj.com/web/macro/h5-anti-fraud-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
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
      <div class="s3-container w375">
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
      <div class="s4-container w375">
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
          <div class="s4-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/anti-fraud-4-img2.webp"
            />
            <div class="s4-item-text">
              <h4 class="s4-item-title">
                {{ t('antiFraud.channels.service.title') }}
              </h4>
              <p class="s4-item-desc">
                {{ t('antiFraud.channels.service.description') }}
              </p>
            </div>
            <button
              class="s4-item-btn"
              @click="toService"
            >
              {{ t('antiFraud.channels.service.action') }}
            </button>
          </div>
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
          <span>{{ t('antiFraud.channels.warningHighlight') }}</span>
          {{ t('antiFraud.channels.warningDescription') }}
        </p>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.anti-fraud {
  background: #f8f8f8;

  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      left: 0;
      top: 0;
      padding-top: 50rem;
      width: 100%;
      height: 100%;
      text-align: center;
      .banner-title {
        color: #fff;
        width: 305rem;
        margin-inline: auto;
        font-size: 24rem;
      }
      .s1-desc {
        margin-top: 6rem;
        width: 305rem;
        margin-inline: auto;
        opacity: 0.7;
        font-size: 14rem;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s2 {
    padding: 32rem 0;
    text-align: center;
    background-color: #fff;
    .h2 {
      color: #040e2c;
    }
    .s2-desc {
      margin-top: 4rem;
      color: #4f566b;
      font-size: 12rem;
      font-family: PingFang SC-Regular;
    }
    .s2-content {
      margin-top: 32rem;
      border-radius: 8rem;
      box-shadow: 0px 0px 15px 0px rgba(201, 201, 201, 0.25);
      background-color: #fff;
      padding: 16rem 12rem;
      .s2-title {
        color: #00245e;
        font-size: 16rem;
        font-weight: 500;
        margin-bottom: 20rem;
      }
      .s2-li {
        font-size: 12rem;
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
    padding: 32rem 0;
    text-align: center;
    .h2 {
      color: #040e2c;
    }
    .s3-desc {
      margin-top: 4rem;
      font-size: 12rem;
      font-family: PingFang SC-Regular;
      color: #4f566b;
    }
    .s3-list {
      margin-top: 32rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16rem;

      .s3-item {
        padding: 16rem 12rem;
        border-radius: 12rem;
        background: #fff;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: left;
        img {
          width: 42rem;
          flex-shrink: 0;
        }
        .s3-item-title {
          margin-top: 16rem;
          font-weight: 500;
          font-size: 14rem;
          color: #040e2c;
          text-align: center;
        }
        .s3-item-desc {
          margin-top: 10rem;
          font-size: 10rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
          min-height: 42rem;
        }
        .s3-item-info {
          margin-top: 12rem;
          color: #00245e;
          font-size: 12rem;
          font-weight: 500;
          span {
            font-family: PingFang SC-Regular;
            font-weight: 400;
          }
        }
      }
    }
  }
  .s4 {
    padding-block: 32rem;
    text-align: center;
    .h2 {
      color: #040e2c;
    }
    .s4-desc {
      margin-top: 4rem;
      font-size: 12rem;
      color: #4f566b;
    }
    .s4-text {
      margin-top: 32rem;
      padding: 16rem 12rem;
      border-radius: 12rem;
      background: #fff;
      box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.15);
      .s4-text-title {
        font-size: 16rem;
        font-weight: 500;
        color: #040e2c;
      }
      .s4-text-desc {
        margin-top: 16rem;
        color: #4f566b;
        font-size: 10rem;
        font-family: PingFang SC-Regular;
      }
    }
    .s4-list {
      margin-top: 20rem;
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 20rem;
      .s4-item {
        padding: 16rem;
        background: #ffffff;
        box-shadow: 0px 0px 36px 0px rgba(201, 201, 201, 0.1);
        border-radius: 12rem;
        display: flex;

        align-items: center;
        img {
          width: 32rem;
        }
        .s4-item-text {
          text-align: left;
          margin-left: 10rem;
        }
        .s4-item-title {
          font-weight: 500;
          font-size: 16rem;
          color: #040e2c;
        }
        .s4-item-desc {
          color: #00245e;
          font-family: PingFang SC-Regular;
          font-size: 12rem;
        }
        .s4-item-btn {
          margin-left: auto;
          min-width: 74rem;
          padding-inline: 12rem;
          color: #00245e;
          padding-block: 6rem;
          outline: 1rem solid #00245e;
          border-radius: 6rem;
          font-size: 12rem;
        }
      }
    }
    .s4-bottom {
      margin-top: 20rem;
      background: #f3f6fb;
      border-radius: 12rem;
      outline: 1rem solid #00245e;
      padding: 16rem 12rem;
      .s4-bottom-title {
        font-size: 16rem;
        font-weight: 600;
        color: #040e2c;
        span {
          color: #00245e;
        }
      }
      .s4-bottom-desc {
        margin-top: 12rem;
        font-size: 12rem;
        color: #4f566b;
        span {
          color: #00245e;
          font-weight: 500;
        }
      }
    }
    .s4-info {
      margin-top: 20rem;
      font-size: 12rem;
      color: #4f566b;
      font-weight: 500;
      span {
        color: #00245e;
      }
    }
  }
}
</style>
