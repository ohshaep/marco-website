<script lang="ts" setup>
const config = useRuntimeConfig();
const { t } = useI18n();
const qrCode = ref({
  android: '',
  ios: ''
});
const { generateQRCode } = useQRCode();
onMounted(async () => {
  qrCode.value.android = await generateQRCode(config.public.NUXT_PUBLIC_ANDROID_URL);
  qrCode.value.ios = await generateQRCode(config.public.NUXT_PUBLIC_IOS_URL);
});
</script>

<template>
  <main class="mt5">
    <section class="s1">
      <div class="s1-container w375">
        <h1 class="s1-title">
          {{ t('mt5Page.hero.title') }}
        </h1>
        <p class="s1-desc">
          {{ t('mt5Page.hero.description') }}
        </p>
        <div class="s1-qrCodes">
          <div class="s1-qrCode">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              :src="qrCode.android"
            />
            <div class="s1-qrCode-info">
              Android
            </div>
          </div>
          <div class="s1-qrCode">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              :src="qrCode.ios"
            />
            <div class="s1-qrCode-info">
              iOS
            </div>
          </div>
        </div>
      </div>

      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-mt5-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
        <div class="s2-item">
          <h3 class="s2-item-title">
            {{ t('mt5Page.desktop.title') }}
          </h3>
          <div class="s2-item-left">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/h5-mt5-2-img.webp"
            />
          </div>
          <div class="s2-item-right">
            <p class="s2-item-desc">
              {{ t('mt5Page.desktop.description') }}
            </p>
            <ul class="s2-item-ul">
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.0') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.1') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.2') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.3') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.4') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.5') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.desktop.features.6') }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w375">
        <h2 class="h2">
          {{ t('mt5Page.platform.title') }}
        </h2>

        <div class="s3-list2">
          <div class="s3-item2">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/mt5-apple.webp"
            />
            <div class="s3-item2-text">
              <div class="s3-item2-title">
                DOWNLOAD ONTHE
              </div>
              <div class="s3-item2-desc">
                App Store
              </div>
            </div>
          </div>
          <div class="s3-item2">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/mt5-google.webp"
            />
            <div class="s3-item2-text">
              <div class="s3-item2-title">
                GET IT ON
              </div>
              <div class="s3-item2-desc">
                Google Play
              </div>
            </div>
          </div>
          <div class="s3-item2">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/mt5-huaiwei.webp"
            />
            <div class="s3-item2-text">
              <div class="s3-item2-title">
                EXPLORE IT ON
              </div>
              <div class="s3-item2-desc">
                AppGallery
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w375">
        <h2 class="h2">
          {{ t('mt5Page.features.title') }}
        </h2>
        <div class="s4-list">
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.indicators.title') }}
              </h4>
              <SvgIcon
                name="mt5s41"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.indicators.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.touch.title') }}
              </h4>
              <SvgIcon
                name="mt5s42"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.touch.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.history.title') }}
              </h4>
              <SvgIcon
                name="mt5s43"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.history.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.oneClick.title') }}
              </h4>
              <SvgIcon
                name="mt5s44"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.oneClick.h5Description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.news.title') }}
              </h4>
              <SvgIcon
                name="mt5s45"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.news.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.tools.title') }}
              </h4>
              <SvgIcon
                name="mt5s46"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.tools.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.mt5 {
  .s1 {
    position: relative;
    min-height: 344rem;
    .s1-container {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      z-index: 1;
      padding-inline: 16rem;
      padding-top: 32rem;
      .s1-title {
        font-weight: 600;
        font-size: 24rem;
        color: #ffffff;
        text-align: center;
      }
      .s1-desc {
        margin-top: 6rem;
        opacity: 0.7;
        font-size: 14rem;
        padding-inline: 8rem;
        text-align: center;
      }
      .s1-qrCodes {
        margin-top: 50rem;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        gap: 50rem;
        .s1-qrCode {
          width: 80rem;
          img {
            border-radius: 8rem;
          }
          .s1-qrCode-info {
            margin-top: 10rem;
            font-size: 16rem;
            font-family: PingFang SC-Regular;
          }
        }
      }
    }
  }
  .s2 {
    padding-block: 32rem;
    .s2-item {
      background: linear-gradient(270deg, #ffffff 0%, #f3f7ff 100%);
      padding: 32rem 16rem;
      border-radius: 16rem;
      .s2-item-title {
        font-size: 24rem;
        color: #040e2c;
        font-weight: 600;
        text-align: center;
      }
      .s2-item-left {
        margin-top: 24rem;
      }

      .s2-item-right {
        .s2-item-desc {
          margin-top: 16rem;
          font-size: 16rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
        }
        .s2-item-ul {
          margin-top: 20rem;
          .s2-item-li {
            font-size: 14rem;
            font-family: PingFang SC-Regular;
            color: #4f566b;
            margin-bottom: 20rem;
            display: flex;
            align-items: center;
            gap: 8rem;
            &::before {
              content: '●';
              font-size: 6rem;
              vertical-align: middle;
            }
            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }
    }
  }
  .s3 {
    text-align: center;
    padding: 32rem 0;
    .h2 {
      color: #040e2c;
    }

    .s3-list2 {
      margin-top: 32rem;
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 16rem;
      .s3-item2 {
        min-width: 153rem;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8rem;
        padding: 7rem;
        border-radius: 8rem;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
        outline: 1px solid #ececec;
        img {
          width: 26rem;
        }
        .s3-item2-text {
          text-align: left;
          .s3-item2-title {
            font-size: 10rem;
            font-weight: 400;
            color: #4f566b;
            line-height: 14rem;
          }
          .s3-item2-desc {
            font-weight: 500;
            font-size: 16rem;
            line-height: 22rem;
            color: #040e2c;
          }
        }
      }
    }
  }
  .s4 {
    text-align: center;
    padding-block: 32rem;
    background: #f8f8f8;
    .h2 {
      text-align: center;
      color: #040e2c;
    }
    .s4-list {
      margin-top: 32rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16rem;
      .s4-item {
        cursor: pointer;
        background: #fff;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
        border-radius: 12rem;
        padding: 12rem;
        min-height: 126rem;
        text-align: left;
        .s4-item-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #00245e;
          .s4-item-title {
            font-weight: 500;
            font-size: 14rem;
            color: #040e2c;
          }
        }
        .s4-item-desc {
          margin-top: 10rem;
          font-size: 12rem;
          color: #4f566b;
          line-height: 17rem;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
}
</style>
