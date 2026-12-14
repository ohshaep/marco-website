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
        <div class="w375">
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
          src="https://jyweb.hdbtkj.com/web/macro/h5-app-1-bg.webp"
        />
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w375">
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
              src="https://jyweb.hdbtkj.com/web/macro/h5-app-4-img.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w375">
        <h2 class="h2">
          {{ t('downloadApp.benefits.title') }}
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
              {{ t('downloadApp.features.items.quotes.h5Description') }}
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
              {{ t('downloadApp.features.items.execution.h5Description') }}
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
              {{ t('downloadApp.features.items.support.h5Description') }}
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
              {{ t('downloadApp.features.items.deposit.h5Description') }}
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
              {{ t('downloadApp.features.items.news.h5Description') }}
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
              {{ t('downloadApp.features.items.demo.h5Description') }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
        <h2 class="s2-title">
          {{ t('downloadApp.benefits.h5title') }}
        </h2>
        <div class="s2-content">
          <div class="s2-left">
            <div class="s2-left-head">
              <div class="s2-left-head-text">
                <div class="s2-left-head-tag">
                  <SvgIcon
                    name="gift"
                    size="14rem"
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
      <div class="s5-container w375">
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
              size="26rem"
            />
            ios
          </button>
          <button class="s5-btn">
            <SvgIcon
              name="android-btn"
              size="26rem"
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
  background: #f8f8f8;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      width: 100%;
      padding-top: 32rem;
      .s1-title {
        font-size: 24rem;
        font-weight: 600;
        text-align: center;
      }
      .s1-desc {
        font-size: 14rem;
        line-height: 20rem;
        margin-top: 6rem;
        opacity: 0.7;
        padding-inline: 8rem;
        text-align: center;
      }
      .s1-qrCode {
        margin-top: 30rem;
        display: flex;
        justify-content: center;
        gap: 32rem;
        img {
          width: 104rem;
          border-radius: 8rem;
        }
        .s1-btns {
          .s1-info {
            font-size: 14rem;
            line-height: 20rem;
            font-weight: 500;
          }
          .s1-btn {
            min-width: 120rem;
            margin-top: 12rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2rem;
            padding-block: 5rem;
            border-radius: 51rem;
            background-color: #fff;
            font-size: 12rem;
            font-weight: 500;
            color: #00245e;

            img {
              width: 20rem;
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
    padding-block: 32rem;
    .s2-title {
      font-size: 24rem;
      text-align: center;
      font-weight: 600;
      color: #040e2c;
    }
    .s2-content {
      margin-top: 32rem;
      .s2-left {
        border-radius: 12rem;
        background: linear-gradient(180deg, #ffffff 0%, #ffffff 100%);
        padding: 20rem 26rem;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);

        .s2-left-head {
          display: flex;
          justify-content: space-between;

          .s2-left-head-text {
            .s2-left-head-tag {
              width: fit-content;
              display: flex;
              align-items: center;
              gap: 4rem;
              background: #f3f6fb;
              border-radius: 5rem;
              color: #00245e;
              padding: 7rem 10rem;
            }
            .s2-left-head-title {
              margin-top: 16rem;
              color: #00245e;
              font-size: 20rem;
              font-weight: 600;
              span {
                color: #040e2c;
              }
            }
          }
          img {
            width: 106rem;
          }
        }
        .s2-left-desc {
          margin-top: 11rem;
          color: #4f566b;
          font-size: 12rem;
          font-family: PingFang SC-Regular;
        }
        .s2-left-ul {
          margin-top: 16rem;
          display: flex;
          justify-content: space-between;
          .s2-left-li {
            color: #00245e;
            font-size: 12rem;
            display: flex;
            align-items: center;
            gap: 7rem;
            &::before {
              content: '';
              display: inline-block;
              width: 11rem;
              height: 9rem;
              background: url(https://jyweb.hdbtkj.com/web/macro/app-2-icon1.webp);
              background-size: cover;
            }
          }
        }
        .s2-left-btn {
          width: 100%;
          margin-top: 20rem;
          padding-block: 11rem;
          border-radius: 4rem;
          background: #00245e;
          font-weight: 500;
          font-size: 12rem;
          position: relative;
        }
      }
      .s2-right {
        .s2-right-item {
          margin-top: 20rem;
          border-radius: 12rem;
          background-color: #fff;
          padding: 20rem 26rem;
          padding-right: 14rem;
          display: flex;
          justify-content: space-between;
          gap: 3rem;
          box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
          .s2-right-item-text {
            .s2-right-item-title {
              font-size: 20rem;
              font-weight: 600;
              color: #040e2c;
              span {
                color: #00245e;
              }
            }
            .s2-right-item-desc {
              margin-top: 12rem;
              font-size: 12rem;
              color: #4f566b;
              font-family: PingFang SC-Regular;
            }
          }
          img {
            width: 100rem;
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
      margin-top: 32rem;
      text-align: center;
      color: #4f566b;
      font-family: PingFang SC-Regular;
      font-size: 12rem;
    }
  }
  .s3 {
    padding-block: 32rem;
    text-align: center;
    .h2 {
      color: #040e2c;
    }
    .s3-list {
      margin-top: 32rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16rem;
      .s3-item {
        background-color: #fff;
        padding: 16rem 12rem;
        border-radius: 12rem;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
        min-height: 151rem;
        img {
          width: 26rem;
          margin-inline: auto;
        }
        .s3-item-title {
          margin-top: 16rem;
          font-size: 14rem;
          color: #040e2c;
          font-weight: 500;
        }
        .s3-item-desc {
          margin-top: 6rem;
          font-size: 12rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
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
    .s4-content {
      margin-top: 32rem;
      display: flex;
      flex-direction: column;
      gap: 20rem;
      .s4-left {
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .s4-item {
          text-align: left;
          padding: 12rem;
          background: #fff;
          box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
          border-radius: 12rem;
          display: flex;
          gap: 12rem;
          min-height: 90rem;

          .s4-item-num {
            color: #040e2c;
            font-weight: 500;
            font-size: 16rem;
          }
          .s4-item-text {
            .s4-item-title {
              color: #040e2c;
              font-weight: 500;
              font-size: 16rem;
            }
            .s4-item-desc {
              margin-top: 10rem;
              color: #4f566b;
              font-size: 12rem;
            }
          }
          &:hover {
            outline: 1px solid #00245e;
            .s4-item-num {
              color: #00245e;
            }
            .s4-item-text {
              .s4-item-title {
                color: #00245e;
              }
            }
          }
        }
      }
      .s4-right {
        order: -1;
      }
    }
  }
  .s5 {
    background: #051026;
    padding: 60rem 0;
    position: relative;

    .s5-container {
      position: relative;
      z-index: 1;
      text-align: center;
      .banner-title {
        width: 216rem;
        margin-inline: auto;
        color: #fff;
        font-size: 24rem;
      }
      .s5-desc {
        margin-top: 12rem;
        font-size: 12rem;
        font-family: PingFang SC-Regular;
      }
      .s5-btns {
        display: flex;
        justify-content: center;
        margin-top: 32rem;
        gap: 30rem;
        .s5-btn {
          display: flex;
          gap: 6rem;
          justify-content: center;
          align-items: center;
          padding-block: 7rem;
          min-width: 116rem;
          border-radius: 51rem;
          font-size: 14rem;
          font-weight: 500;
          color: #00245e;
          background: #fff;
        }
      }
    }
    .s5-bg {
      position: absolute;
      right: 0rem;
      bottom: 0;
      width: 192rem;
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .app .s2 .s2-content .s2-left .s2-left-head {
    align-items: center;
    img {
      width: 80rem;
    }
  }
  .app .s2 .s2-content .s2-right .s2-right-item {
    align-items: center;
    img {
      width: 80rem;
    }
  }
}
</style>
