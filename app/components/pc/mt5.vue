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
      <div class="s1-container w1200">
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
        <div class="s1-info">
          {{ t('mt5Page.hero.note') }}
        </div>
      </div>
      <div class="s1-text">
        <div class="s1-text-img">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/mt5-1-img.webp"
          />
        </div>
        <div class="s1-text-desc">
          {{ t('mt5Page.hero.compatible') }}<br>
          Android<br>
          {{ t('mt5Page.hero.andIos') }}
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/mt5-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <div class="s2-item">
          <div class="s2-item-left">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/mt5-2-img.webp"
            />
          </div>
          <div class="s2-item-right">
            <h3 class="s2-item-title">
              {{ t('mt5Page.mac.title') }}
            </h3>
            <p class="s2-item-desc">
              {{ t('mt5Page.mac.description') }}
            </p>
            <ul class="s2-item-ul">
              <li class="s2-item-li">
                {{ t('mt5Page.mac.features.0') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.mac.features.1') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.mac.features.2') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.mac.features.3') }}
              </li>
              <li class="s2-item-li">
                {{ t('mt5Page.mac.features.4') }}
              </li>
            </ul>
            <button class="s2-item-btn">
              {{ t('mt5Page.download') }}
            </button>
          </div>
        </div>
        <div class="s2-item">
          <div class="s2-item-left">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/mt5-2-img.webp"
            />
          </div>
          <div class="s2-item-right">
            <h3 class="s2-item-title">
              {{ t('mt5Page.desktop.title') }}
            </h3>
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
            <button class="s2-item-btn">
              {{ t('mt5Page.download') }}
            </button>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <h2 class="h2">
          {{ t('mt5Page.platform.title') }}
        </h2>
        <p class="h3 mt-64">
          {{ t('mt5Page.platform.description') }}
        </p>
        <div class="s3-list">
          <div class="s3-item">
            <SvgIcon
              name="mac"
              size="50rem"
            />
            {{ t('mt5Page.platform.macos') }}
          </div>
          <div class="s3-item">
            <SvgIcon
              name="linux"
              size="50rem"
            />
            Linux
          </div>
          <div class="s3-item">
            <SvgIcon
              name="windows"
              size="50rem"
            />
            Windows
          </div>
          <div class="s3-item">
            <SvgIcon
              name="webTerminal"
              size="50rem"
            />
            WebTerminal
          </div>
        </div>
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
            <div class="s3-item2-info">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-apple-qrCode.webp"
              />
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-item-bg.webp"
              />
              <p class="s3-item2-info-text">
                {{ t('mt5Page.platform.appleScan') }}
              </p>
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
            <div class="s3-item2-info">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-google-qrCode.webp"
              />
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-item-bg.webp"
              />
              <p class="s3-item2-info-text">
                {{ t('mt5Page.platform.googleScan') }}
              </p>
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
            <div class="s3-item2-info">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-huaiwei-qrCode.webp"
              />
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/mt5-item-bg.webp"
              />
              <p class="s3-item2-info-text">
                {{ t('mt5Page.platform.huaweiScan') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w1200">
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('mt5Page.features.items.oneClick.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-top">
              <h4 class="s4-item-title">
                {{ t('mt5Page.features.items.news.title') }}
              </h4>
              <SvgIcon
                name="mt5s45"
                size="50rem"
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
                size="50rem"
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
  padding-top: 64rem;
  .s1 {
    padding-top: 90rem;
    padding-bottom: 56rem;
    position: relative;
    .s1-title {
      font-weight: 600;
      font-size: 50rem;
      color: #ffffff;
    }
    .s1-desc {
      margin-top: 30rem;
      opacity: 0.7;
      font-size: 24rem;
      width: 700rem;
    }
    .s1-qrCodes {
      margin-top: 30rem;
      display: flex;
      align-items: center;
      text-align: center;
      gap: 50rem;
      .s1-qrCode {
        width: 100rem;
        img {
          border-radius: 8rem;
        }
        .s1-qrCode-info {
          margin-top: 16rem;
          font-size: 24rem;
          font-family: PingFang SC-Regular;
        }
      }
    }
    .s1-info {
      margin-top: 20rem;
      font-size: 24rem;
      color: #ffffff;
      font-weight: 500;
    }
    .s1-bg {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      z-index: -1;
    }
    .s1-text {
      position: absolute;
      z-index: 1;
      width: 345rem;

      right: 360rem;
      top: 190rem;
      .s1-text-img {
        width: 133rem;
        height: 133rem;
        position: absolute;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.02);
        box-shadow: 0px 9px 23px 0px rgba(0, 87, 255, 0.5);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1rem solid #4e9eff;
        img {
          width: 50rem;
        }
      }
      .s1-text-desc {
        height: 184rem;
        font-size: 36rem;
        font-weight: 500;
        line-height: 50rem;
        text-align: center;
        border: 1rem solid #4f8bff;
        padding: 17rem 14rem;
        border-radius: 20rem;
        background: rgba(255, 255, 255, 0.05);
      }
    }
  }
  .s2 {
    .s2-item {
      margin-block: 100rem;
      background: linear-gradient(270deg, #ffffff 0%, #f3f7ff 100%);
      display: flex;
      gap: 74rem;
      align-items: flex-start;
      padding: 50rem 30rem 30rem 70rem;
      border-radius: 16rem;
      .s2-item-left {
        width: 487rem;
        flex-shrink: 0;
      }
      .s2-item-right {
        width: 501rem;
        .s2-item-title {
          font-size: 40rem;
          color: #040e2c;
          font-weight: 600;
        }
        .s2-item-desc {
          margin-top: 9rem;
          font-size: 16rem;
          color: #4f566b;
        }
        .s2-item-ul {
          margin-top: 28rem;
          .s2-item-li {
            font-size: 16rem;
            font-family: PingFang SC-Regular;
            color: #4f566b;
            margin-bottom: 20rem;
            &::before {
              content: '●';
              font-size: 6rem;
              vertical-align: middle;
              margin-right: 8rem;
            }
            &:last-child {
              margin-bottom: 0;
            }
          }
        }
        .s2-item-btn {
          margin-top: 40rem;
          min-width: 130rem;
          text-align: center;
          padding-block: 11rem;
          background: #00245e;
          border-radius: 8rem;
          font-size: 16rem;
          font-weight: 500;
          &:hover {
            background: #006cf6;
          }
        }
      }
      &:last-child {
        gap: 0;
        justify-content: space-between;
        .s2-item-right {
          order: -1;
        }
        .s2-item-left {
          margin-top: 36rem;
        }
      }
    }
  }
  .s3 {
    text-align: center;
    padding: 100rem 0 358rem;
    .h2 {
      color: #040e2c;
    }
    .h3 {
      color: #4f566b;
    }
    .s3-list {
      margin-top: 40rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .s3-item {
        display: flex;
        align-items: center;
        gap: 16rem;
        padding: 22rem 35rem;
        border-radius: 16rem;
        box-shadow: 0px 3px 28px 0px rgba(201, 201, 201, 0.25);
        outline: 1px solid #ececec;
        color: #00245e;
        font-size: 30rem;
        font-weight: 500;
        &:hover {
          color: #fff;
          background-color: #00245e;
          cursor: pointer;
        }
      }
    }
    .s3-list2 {
      margin-top: 32rem;
      display: flex;
      justify-content: center;
      gap: 26rem;
      .s3-item2 {
        display: flex;
        align-items: center;
        gap: 16rem;
        padding: 16rem 24rem;
        border-radius: 16rem;
        box-shadow: 0px 3px 28px 0px rgba(201, 201, 201, 0.25);
        outline: 1px solid #ececec;
        position: relative;
        img {
          width: 50rem;
        }
        .s3-item2-text {
          text-align: left;
          .s3-item2-title {
            font-size: 14rem;
            font-weight: 500;
            color: #4f566b;
            line-height: 20rem;
          }
          .s3-item2-desc {
            font-weight: 500;
            font-size: 30rem;
            line-height: 1.3;
            color: #040e2c;
          }
        }
        .s3-item2-info {
          display: none;
          position: absolute;
          bottom: -16rem;
          left: 50%;
          transform: translate(-50%, 100%);
          width: 230rem;
          padding-top: 44rem;
          z-index: 1;
          img {
            width: unset;
            &:first-child {
              width: 130rem;
              margin-inline: auto;
            }
            &:nth-child(2) {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              z-index: -1;
            }
          }
          .s3-item2-info-text {
            margin-top: 20rem;
            text-align: center;
            font-size: 16rem;
            color: #4f566b;
            font-family: PingFang SC-Regular;
          }
        }
        &:hover {
          .s3-item2-info {
            display: initial;
          }
        }
      }
    }
  }
  .s4 {
    text-align: center;
    padding-block: 100rem;
    background: #f8f8f8;
    .s4-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 50rem 75rem;
      .s4-item {
        cursor: pointer;
        background: #fff;
        box-shadow: 0px 0px 36px 0px rgba(201, 201, 201, 0.1);
        border-radius: 20rem;
        padding: 21rem 32rem 16rem;
        min-height: 173rem;
        text-align: left;
        .s4-item-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #00245e;
          .s4-item-title {
            font-weight: 500;
            font-size: 20rem;
            color: #040e2c;
          }
        }
        .s4-item-desc {
          margin-top: 20rem;
          font-size: 16rem;
          color: #4f566b;
          line-height: 22rem;
          font-family: PingFang SC-Regular;
        }
        &:hover {
          background: #00245e;
          .s4-item-top {
            color: #fff;
            .s4-item-title {
              color: #fff;
            }
          }
          .s4-item-desc {
            color: rgba(255, 255, 255, 0.7);
          }
        }
      }
    }
  }
}
</style>
