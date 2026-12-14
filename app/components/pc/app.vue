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
  <main class="app">
    <section class="s1">
      <div class="s1-container">
        <div class="w1200">
          <h1 class="s1-title">
            {{ t('downloadApp.hero.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('downloadApp.hero.description') }}
          </p>
          <div class="s1-qrCode">
            <div class="s1-img">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                :src="qrCode.ios"
              />
            </div>
            <div class="s1-btns">
              <p class="s1-info">
                {{ t('downloadApp.hero.scan') }}
              </p>
              <button class="s1-btn">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/app-1-icon1.webp"
                />App Store
              </button>
              <button class="s1-btn">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/app-1-icon2.webp"
                />Google Play
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/app-1-bg.webp"
        />
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w1200">
        <h2 class="h2">
          {{ t('downloadApp.details.title') }}
        </h2>
        <div class="s4-content">
          <div class="s4-left">
            <div class="s4-item">
              <div class="s4-item-num">
                01
              </div>
              <div class="s4-item-text">
                <h4 class="s4-item-title">
                  {{ t('downloadApp.details.items.live.title') }}
                </h4>
                <p class="s4-item-desc">
                  {{ t('downloadApp.details.items.live.description') }}
                </p>
              </div>
            </div>
            <div class="s4-item">
              <div class="s4-item-num">
                02
              </div>
              <div class="s4-item-text">
                <h4 class="s4-item-title">
                  {{ t('downloadApp.details.items.products.title') }}
                </h4>
                <p class="s4-item-desc">
                  {{ t('downloadApp.details.items.products.description') }}
                </p>
              </div>
            </div>
            <div class="s4-item">
              <div class="s4-item-num">
                03
              </div>
              <div class="s4-item-text">
                <h4 class="s4-item-title">
                  {{ t('downloadApp.details.items.platform.title') }}
                </h4>
                <p class="s4-item-desc">
                  {{ t('downloadApp.details.items.platform.description') }}
                </p>
              </div>
            </div>
            <div class="s4-item">
              <div class="s4-item-num">
                04
              </div>
              <div class="s4-item-text">
                <h4 class="s4-item-title">
                  {{ t('downloadApp.details.items.accounts.title') }}
                </h4>
                <p class="s4-item-desc">
                  {{ t('downloadApp.details.items.accounts.description') }}
                </p>
              </div>
            </div>
          </div>
          <div class="s4-right">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-4-img.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <h2 class="h2">
          {{ t('downloadApp.features.title') }}
        </h2>
        <div class="s3-list">
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img1.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.quotes.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.quotes.line1') }}<br>{{ t('downloadApp.features.items.quotes.line2') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img2.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.execution.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.execution.line1') }}<br>
              {{ t('downloadApp.features.items.execution.line2') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img3.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.support.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.support.line1') }}<br>{{ t('downloadApp.features.items.support.line2') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img4.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.deposit.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.deposit.line1') }}<br>{{ t('downloadApp.features.items.deposit.line2') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img5.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.news.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.news.line1') }}<br>{{ t('downloadApp.features.items.news.line2') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/app-3-img6.webp"
            />
            <h4 class="s3-item-title">
              {{ t('downloadApp.features.items.demo.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('downloadApp.features.items.demo.line1') }}<br>{{ t('downloadApp.features.items.demo.line2') }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <h2 class="s2-title">
          {{ t('downloadApp.benefits.title') }}
        </h2>
        <div class="s2-content">
          <div class="s2-left">
            <div class="s2-left-head">
              <div class="s2-left-head-text">
                <div class="s2-left-head-tag">
                  <SvgIcon
                    name="gift"
                    size="19rem"
                  />
                  {{ t('downloadApp.benefits.first.title') }}
                </div>
                <h3 class="s2-left-head-title">
                  {{ t('downloadApp.benefits.first.line1') }}<br>
                  {{ t('downloadApp.benefits.first.line2') }}
                  <span>{{ t('downloadApp.benefits.first.highlight') }}</span>
                </h3>
              </div>
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/app-2-img1.webp"
              />
            </div>
            <p class="s2-left-desc">
              {{ t('downloadApp.benefits.first.description') }}
            </p>
            <div class="s2-left-ul">
              <div class="s2-left-li">
                {{ t('downloadApp.benefits.first.point1') }}
              </div>
              <div class="s2-left-li">
                {{ t('downloadApp.benefits.first.point2') }}
              </div>
              <div class="s2-left-li">
                {{ t('downloadApp.benefits.first.point3') }}
              </div>
            </div>
            <button class="s2-left-btn">
              {{ t('downloadApp.benefits.first.action') }}
              <div class="s2-qrCodes">
                <div class="s2-qrCode">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    :src="qrCode.ios"
                  />
                  Apple
                </div>
                <div class="s2-qrCode">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    :src="qrCode.android"
                  />
                  Android
                </div>
              </div>
            </button>
          </div>
          <div class="s2-right">
            <div class="s2-right-item">
              <div class="s2-right-item-text">
                <h3 class="s2-right-item-title">
                  {{ t('downloadApp.benefits.invite.line1') }}
                  <span>{{ t('downloadApp.benefits.invite.highlight') }}</span>
                </h3>
                <p class="s2-right-item-desc">
                  {{ t('downloadApp.benefits.invite.description') }}
                </p>
              </div>
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/app-2-img2.webp"
              />
            </div>
            <div class="s2-right-item">
              <div class="s2-right-item-text">
                <h3 class="s2-right-item-title">
                  <span>{{ t('downloadApp.benefits.loss.highlight') }}</span>{{ t('downloadApp.benefits.loss.title') }}
                </h3>
                <p class="s2-right-item-desc">
                  {{ t('downloadApp.benefits.loss.description') }}
                </p>
              </div>
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/app-2-img3.webp"
              />
            </div>
          </div>
        </div>
        <p class="s2-info">
          {{ t('downloadApp.benefits.disclaimer') }}
        </p>
        <!-- <div class="s2-btns">
          <button class="s2-btn">
            <SvgIcon
              name="apple-btn"
              size="36rem"
            />
            ios
          </button>
          <button class="s2-btn">
            <SvgIcon
              name="android-btn"
              size="36rem"
            />
            Android
          </button>
        </div> -->
      </div>
    </section>

    <section class="s5">
      <div class="s5-container w1200">
        <h2 class="banner-title">
          {{ t('downloadApp.final.title') }}
        </h2>
        <p class="s5-desc">
          {{ t('downloadApp.final.description') }}
        </p>
        <div class="s5-btns">
          <button class="s5-btn">
            <SvgIcon
              name="apple-btn"
              size="36rem"
            />
            ios
          </button>
          <button class="s5-btn">
            <SvgIcon
              name="android-btn"
              size="36rem"
            />
            Android
          </button>
        </div>
      </div>
      <div class="s5-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/app-5-bg.webp"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.app {
  padding-top: 64rem;
  background: #f8f8f8;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      width: 100%;
      padding-top: 86rem;
      .s1-title {
        font-size: 50rem;
        font-weight: 600;
      }
      .s1-desc {
        font-size: 24rem;
        line-height: 34rem;
        margin-top: 30rem;
        width: 707rem;
        opacity: 0.7;
      }
      .s1-qrCode {
        margin-top: 50rem;
        display: flex;
        gap: 30rem;
        img {
          width: 180rem;
          border-radius: 10rem;
        }
        .s1-btns {
          .s1-info {
            font-size: 20rem;
            font-weight: 500;
          }
          .s1-btn {
            min-width: 200rem;
            margin-top: 17rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6rem;
            padding-block: 10rem;
            border-radius: 51rem;
            background-color: #fff;
            font-size: 20rem;
            font-weight: 500;
            color: #00245e;
            &:hover {
              background-color: #006cf6;
              color: #fff;
            }
            img {
              width: 36rem;
              flex-shrink: 0;
            }
            &:nth-last-child(2) {
              &:hover {
                img {
                  filter: brightness(0) invert(1);
                }
                background-color: #006cf6;
                color: #fff;
              }
            }
          }
        }
      }
    }
  }
  .s2 {
    padding-block: 100rem;
    .s2-title {
      font-size: 40rem;
      text-align: center;
      font-weight: 600;
      color: #040e2c;
    }
    .s2-content {
      margin-top: 50rem;
      display: flex;
      align-items: flex-start;
      gap: 36rem;
      .s2-left {
        width: 582rem;
        border-radius: 20rem;
        background: linear-gradient(180deg, #ffffff 0%, #ffffff 100%);
        padding: 33rem 42rem 40rem;
        &:hover {
          box-shadow: 0px 0px 30rem 0px rgba(201, 201, 201, 0.2);
        }
        .s2-left-head {
          display: flex;
          justify-content: space-between;

          .s2-left-head-text {
            padding-top: 7rem;
            .s2-left-head-tag {
              width: fit-content;
              display: flex;
              align-items: center;
              gap: 10rem;
              background: #f3f6fb;
              border-radius: 8rem;
              color: #00245e;
              padding: 11rem 16rem;
            }
            .s2-left-head-title {
              margin-top: 20rem;
              color: #00245e;
              font-size: 36rem;
              font-weight: 600;
              span {
                color: #040e2c;
              }
            }
          }
          img {
            width: 173rem;
          }
        }
        .s2-left-desc {
          margin-top: 20rem;
          color: #4f566b;
          font-size: 16rem;
          font-family: PingFang SC-Regular;
        }
        .s2-left-ul {
          margin-top: 24rem;
          display: flex;
          justify-content: space-between;
          .s2-left-li {
            color: #00245e;
            font-size: 16rem;
            display: flex;
            align-items: center;
            gap: 12rem;
            &::before {
              content: '';
              display: inline-block;
              width: 18rem;
              height: 14rem;
              background: url(https://jyweb.hdbtkj.com/web/macro/app-2-icon1.webp);
              background-size: cover;
            }
          }
        }
        .s2-left-btn {
          width: 100%;
          margin-top: 40rem;
          padding-block: 14rem;
          border-radius: 8rem;
          background: #00245e;
          font-weight: 500;
          font-size: 20rem;
          position: relative;
          .s2-qrCodes {
            display: none;
            position: absolute;
            z-index: 1;
            width: 375rem;
            height: 260rem;
            background-color: #fff;
            left: 50%;
            transform: translateX(-50%);
            top: 100%;
            gap: 46rem;
            justify-content: center;
            padding-top: 43rem;
            border-radius: 19rem;
            box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.2);
            .s2-qrCode {
              img {
                width: 120rem;
                margin-bottom: 15rem;
              }
              font-size: 26rem;
              color: #040e2c;
              font-family: PingFang SC-Regular;
              font-weight: 400;
            }
          }
          &:hover {
            background-color: #006cf6;
            .s2-qrCodes {
              display: flex;
            }
          }
        }
      }
      .s2-right {
        width: 582rem;
        align-self: stretch;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 20rem;
        .s2-right-item {
          border-radius: 20rem;
          background-color: #fff;
          padding: 32rem 24rem 32rem 32rem;
          display: flex;
          justify-content: space-between;
          gap: 20rem;
          min-height: 207rem;
          &:hover {
            box-shadow: 0px 0px 30rem 0px rgba(201, 201, 201, 0.2);
          }
          .s2-right-item-text {
            .s2-right-item-title {
              font-size: 32rem;
              font-weight: 600;
              color: #040e2c;
              span {
                color: #00245e;
              }
            }
            .s2-right-item-desc {
              margin-top: 32rem;
              font-size: 16rem;
              color: #4f566b;
              font-family: PingFang SC-Regular;
            }
          }
          img {
            width: 180rem;
            flex-shrink: 0;
          }
        }
      }
    }
    .s2-btns {
      display: flex;
      justify-content: center;
      margin-top: 50rem;
      gap: 50rem;
      .s2-btn {
        display: flex;
        gap: 6rem;
        justify-content: center;
        align-items: center;
        padding-block: 10rem;
        min-width: 180rem;
        background: #00245e;
        border-radius: 51rem;
        font-size: 20rem;
        font-weight: 500;
        color: #fff;
        &:hover {
          background-color: #006cf6;
        }
      }
    }
    .s2-info {
      margin-top: 50rem;
      text-align: center;
      color: #4f566b;
      font-family: PingFang SC-Regular;
      font-size: 16rem;
    }
  }
  .s3 {
    padding-block: 50rem 100rem;
    text-align: center;
    .s3-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 50rem 36rem;
      .s3-item {
        background-color: #fff;
        padding: 30rem 17rem;
        border-radius: 16rem;
        &:hover {
          box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.3);
        }

        img {
          width: 62rem;
          margin-inline: auto;
        }
        .s3-item-title {
          margin-top: 20rem;
          font-size: 20rem;
          color: #040e2c;
          font-weight: 600;
        }
        .s3-item-desc {
          margin-top: 8rem;
          font-size: 16rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
  .s4 {
    padding-block: 100rem;
    background-color: #fff;
    text-align: center;
    .s4-content {
      margin-top: 50rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 100rem;
      .s4-left {
        display: flex;
        flex-direction: column;
        gap: 30rem;
        .s4-item {
          text-align: left;
          padding: 24rem;
          background: #fff;
          box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.3);
          border-radius: 16rem;
          display: flex;
          gap: 12rem;
          min-height: 132rem;
          &:hover {
            outline: 1rem solid #00245e;
            .s4-item-num {
              color: #00245e;
            }
            .s4-item-text {
              .s4-item-title {
                color: #00245e;
              }
            }
          }
          .s4-item-num {
            color: #040e2c;
            font-weight: 500;
            font-size: 20rem;
          }
          .s4-item-text {
            .s4-item-title {
              color: #040e2c;
              font-weight: 500;
              font-size: 20rem;
            }
            .s4-item-desc {
              width: 479rem;
              margin-top: 12rem;
              color: #4f566b;
              font-size: 16rem;
            }
          }
        }
      }
      .s4-right {
        width: 540rem;
      }
    }
  }
  .s5 {
    background: #051026;
    padding: 100rem 0 76rem;
    position: relative;

    .s5-container {
      position: relative;
      z-index: 1;
      text-align: center;
      .banner-title {
        color: #fff;
      }
      .s5-desc {
        margin-top: 20rem;
        font-size: 20rem;
        font-family: PingFang SC-Regular;
        width: 670rem;
        margin-inline: auto;
      }
      .s5-btns {
        display: flex;
        justify-content: center;
        margin-top: 50rem;
        gap: 50rem;
        .s5-btn {
          display: flex;
          gap: 6rem;
          justify-content: center;
          align-items: center;
          padding-block: 10rem;
          min-width: 170rem;
          border-radius: 51rem;
          font-size: 20rem;
          font-weight: 500;
          color: #00245e;
          background: #fff;
          &:hover {
            color: #fff;
            background-color: #006cf6;
          }
        }
      }
    }
    .s5-bg {
      position: absolute;
      right: 165rem;
      bottom: 0;
      width: 403rem;
    }
  }
}
</style>
