<script lang="ts" setup>
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';

const { t } = useI18n();
</script>

<template>
  <main class="about">
    <section class="s1">
      <div class="s1-container">
        <h1 class="banner-title">
          {{ t('about.title') }}
        </h1>
        <div class="s1-desc">
          {{ t('about.description') }}
        </div>
        <div class="s1-list">
          <div class="s1-item">
            <div class="s1-item-num">
              {{ t('about.stats.clients.value') }}<span>{{ t('about.stats.clients.unit') }}</span>
            </div>
            <div class="s1-item-title">
              {{ t('about.stats.clients.title') }}
            </div>
          </div>
          <div class="s1-item">
            <div class="s1-item-num">
              {{ t('about.stats.orders.value') }}<span>{{ t('about.stats.orders.unit') }}</span>
            </div>
            <div class="s1-item-title">
              {{ t('about.stats.orders.title') }}
            </div>
          </div>
          <div class="s1-item">
            <div class="s1-item-num">
              {{ t('about.stats.volume.value') }}<span>{{ t('about.stats.volume.unit') }}</span>
            </div>
            <div class="s1-item-title">
              {{ t('about.stats.volume.title') }}
            </div>
          </div>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-about-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
        <div class="s2-left">
          <h2 class="h2">
            {{ t('about.honors.title') }}
          </h2>
          <div class="s2-text">
            <p>
              {{ t('about.honors.description1') }}
            </p>
            <p>{{ t('about.honors.description2') }}</p>
          </div>
        </div>
        <div class="s2-right">
          <div class="s2-swiper">
            <Swiper
              :modules="[Navigation]"
              :slides-per-view="1"
              :space-between="50"
            >
              <SwiperSlide>
                <div class="s2-list">
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img1.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.0.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Global Broker of the Year 2026
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img2.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.1.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Most Trusted FX Broker 2026
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img3.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.2.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Best Execution Venue 2026
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img4.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.3.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Most Transparent & Low Spread Broker 2026
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div class="s2-list">
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img5.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.4.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Best Multi-Asset Trading Platform
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img6.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.5.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Best Copy Trading Platform
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img7.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.6.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Overall Best-in-Class Broker
                    </p>
                  </div>
                  <div class="s2-item">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      src="https://jyweb.hdbtkj.com/web/macro/about-2-img8.webp"
                    />
                    <h4 class="s2-item-title">
                      {{ t('about.honors.awards.7.title') }}
                    </h4>
                    <p class="s2-item-desc">
                      Best Fintech & Technology Provider
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w375">
        <div class="s3-left">
          <div class="s3-item">
            <div class="s3-item-head">
              <div class="s3-item-left">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-3-img1.webp"
                />
                <div class="s3-item-text">
                  <div class="s3-item-tag">
                    HKG
                  </div>
                  <div class="s3-item-country">
                    {{ t('about.regulation.hkgx.country') }}
                  </div>
                </div>
              </div>
              <div class="s3-item-right">
                <div class="s3-item-info">
                  <span>{{ t('about.regulation.licenseType') }}</span>
                  <span>{{ t('about.regulation.hkgx.license') }}</span>
                </div>
              </div>
            </div>
            <div class="s3-item-title">
              HKGK
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.hkgx.description') }}
            </p>
          </div>
          <div class="s3-item">
            <div class="s3-item-head">
              <div class="s3-item-left">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-3-img2.webp"
                />
                <div class="s3-item-text">
                  <div class="s3-item-tag">
                    AUS
                  </div>
                  <div class="s3-item-country">
                    {{ t('about.regulation.asic.country') }}
                  </div>
                </div>
              </div>
              <div class="s3-item-right">
                <div class="s3-item-info">
                  <span>{{ t('about.regulation.licenseType') }}</span>
                  <span>{{ t('about.regulation.asic.license') }}</span>
                </div>
              </div>
            </div>
            <div class="s3-item-title">
              ASIC
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.asic.description') }}
            </p>
          </div>
          <div class="s3-item">
            <div class="s3-item-head">
              <div class="s3-item-left">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-3-img3.webp"
                />
                <div class="s3-item-text">
                  <div class="s3-item-tag">
                    SYC
                  </div>
                  <div class="s3-item-country">
                    {{ t('about.regulation.fsa.country') }}
                  </div>
                </div>
              </div>
              <div class="s3-item-right">
                <div class="s3-item-info">
                  <span>{{ t('about.regulation.licenseType') }}</span>
                  <span>{{ t('about.regulation.fsa.license') }}</span>
                </div>
              </div>
            </div>
            <div class="s3-item-title">
              FSA
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.fsa.description') }}
            </p>
          </div>
          <div class="s3-item">
            <div class="s3-item-head">
              <div class="s3-item-left">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-3-img4.webp"
                />
                <div class="s3-item-text">
                  <div class="s3-item-tag">
                    NZL
                  </div>
                  <div class="s3-item-country">
                    {{ t('about.regulation.fspr.country') }}
                  </div>
                </div>
              </div>
              <div class="s3-item-right">
                <div class="s3-item-info">
                  <span>{{ t('about.regulation.licenseType') }}</span>
                  <span>{{ t('about.regulation.fspr.license') }}</span>
                </div>
              </div>
            </div>
            <div class="s3-item-title">
              FSPR
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.fspr.description') }}
            </p>
          </div>
        </div>
        <div class="s3-right">
          <h2 class="h2">
            {{ t('about.regulation.title') }}
          </h2>
          <p class="s3-desc">
            {{ t('about.regulation.description') }}
          </p>
          <div class="s3-rating-box">
            <div class="s3-star">
              <NuxtImg
                v-for="j in 4"
                :key="j + 1 "
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/home-5-icon-star.webp"
              />
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/home-5-icon-star1.webp"
              />
            </div>
            <div class="s3-rating-text">
              9.23<br>Wikifx
            </div>
          </div>
          <p class="s3-info">
            {{ t('about.regulation.rating') }}
          </p>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w375">
        <h2 class="h2">
          {{ t('about.protection.title') }}
        </h2>
        <p class="s4-desc">
          {{ t('about.protection.description') }}
        </p>
        <div class="s4-list">
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.funds.title') }}
              </h3>
              <SvgIcon
                name="abouts41"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.funds.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.security.title') }}
              </h3>
              <SvgIcon
                name="abouts42"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.security.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.balance.title') }}
              </h3>
              <SvgIcon
                name="abouts43"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.balance.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.signals.title') }}
              </h3>
              <SvgIcon
                name="abouts44"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.signals.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.indicators.title') }}
              </h3>
              <SvgIcon
                name="abouts45"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.indicators.description') }}
            </p>
          </div>
          <div class="s4-item">
            <div class="s4-item-head">
              <h3 class="s4-item-title">
                {{ t('about.protection.items.support.title') }}
              </h3>
              <SvgIcon
                name="abouts46"
                size="24rem"
              />
            </div>
            <p class="s4-item-desc">
              {{ t('about.protection.items.support.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="s5">
      <div class="s5-container">
        <div class="w375">
          <h2 class="h2">
            {{ t('about.contact.title') }}
          </h2>
          <p class="s5-desc">
            {{ t('about.contact.description') }}
          </p>
          <div class="s5-list">
            <div class="s5-item">
              <div class="s5-item-head">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-5-icon1.webp"
                />
                {{ t('about.contact.phone') }}
              </div>
              <p class="s5-item-desc">
                （+852）27265008
              </p>
            </div>
            <div class="s5-item">
              <div class="s5-item-head">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/about-5-icon2.webp"
                />
                {{ t('about.contact.email') }}
              </div>
              <p class="s5-item-desc">
                support@macrobullion.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="s5-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-about-5-bg.webp"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.about {
  background: #f8f8f8;
  overflow: hidden;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      padding-top: 144rem;
      text-align: center;
      .banner-title {
        font-weight: 600;
        color: #fff;
      }
      .s1-desc {
        margin-top: 6rem;
        font-size: 14rem;
        font-family: PingFang SC-Regular;
        padding-inline: 24rem;
      }
      .s1-list {
        margin-top: 50rem;
        display: flex;
        justify-content: center;
        gap: 44rem;
        .s1-item {
          .s1-item-num {
            font-size: 30rem;
            line-height: 40rem;
            color: #ffc100;
            font-weight: 500;
            text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
            span {
              font-size: 20rem;
            }
          }
          .s1-item-title {
            font-size: 16rem;
            text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
          }
        }
      }
    }
  }
  .s2 {
    padding-block: 32rem;
    .s2-container {
      display: flex;
      flex-direction: column;
      gap: 12rem;

      .s2-left {
        flex-shrink: 0;
        .h2 {
          color: #040e2c;
          padding-bottom: 4rem;
          font-size: 24rem;
          text-align: center;
        }
        .s2-text {
          margin-top: 4rem;
          padding-inline: 28rem;
          text-align: center;
          p {
            font-size: 12rem;
            color: #4f566b;
            line-height: 17rem;
            font-family: PingFang SC-Regular;
            margin-bottom: 20rem;
            font-weight: 400;
          }
        }
      }
      .s2-right {
        position: relative;
        flex: 1;
        .s2-swiper {
          .s2-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16rem;
            text-align: center;
            .s2-item {
              padding-top: 24rem;
              background-color: #fff;
              border-radius: 12rem;
              box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
              display: flex;
              flex-direction: column;
              align-items: center;
              min-height: 177rem;
              img {
                width: 132rem;
              }
              .s2-item-title {
                margin-top: 16rem;
                font-weight: 500;
                font-size: 12rem;
                color: #040e2c;
                padding-inline: 6rem;
              }
              .s2-item-desc {
                margin-top: 2rem;
                font-family: PingFang SC-Regular;
                font-size: 12rem;
                color: #4f566b;
                opacity: 0.7;
                padding-inline: 6rem;
                text-align: center;
              }
            }
          }
        }
        .custom-prev,
        .custom-next {
          position: absolute;
          color: #b3b6bd;
          &:hover {
            color: #2878ff;
            cursor: pointer;
          }
          &.swiper-button-disabled {
            cursor: not-allowed;
          }
        }
        .custom-prev {
          left: -64rem;
          top: 50%;
          transform: translateY(-50%);
        }
        .custom-next {
          right: -64rem;
          top: 50%;
          transform: translateY(-50%);
        }
      }
    }
  }
  .s3 {
    padding-block: 32rem;
    .s3-container {
      display: flex;
      flex-direction: column;
      gap: 32rem;

      .s3-left {
        flex-shrink: 0;
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        gap: 16rem;
        .s3-item {
          background-color: #fff;
          border-radius: 12rem;
          padding: 16rem;
          box-shadow: 0px 0px 23px 0px rgba(201, 201, 201, 0.1);
          .s3-item-head {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .s3-item-left {
              display: flex;
              align-items: center;
              gap: 8rem;
            }
          }
          img {
            width: 26rem;
          }
          .s3-item-tag {
            font-size: 12rem;
            font-family: PingFang SC-Regular;
            color: rgba($color: #040e2c, $alpha: 0.7);
          }
          .s3-item-country {
            font-size: 12rem;
            font-family: PingFang SC-Regular;
            color: #040e2c;
          }
          .s3-item-title {
            margin-top: 12rem;
            font-size: 32rem;
            font-family: var(--font-bold);
            color: #040e2c;
            font-weight: 600;
          }
          .s3-item-info {
            display: flex;
            border-radius: 46rem;
            overflow: hidden;
            background: #ffffff;
            outline: 1rem solid #d4d9e2;
            font-size: 12rem;
            color: #040e2c;
            font-family: PingFang SC-Regular;
            span {
              min-width: 62rem;
              text-align: center;
              padding-block: 2rem;
              &:last-child {
                background: #bbc4d3;
                color: #fff;
              }
            }
          }
          .s3-item-desc {
            margin-top: 12rem;
            font-weight: 500;
            font-size: 12rem;
            color: #040e2c;
          }
          &:hover {
            background: #00245e;
            .s3-item-tag,
            .s3-item-country,
            .s3-item-title,
            .s3-item-desc {
              color: #fff;
            }
            .s3-item-info {
              outline: none;
              background: #f3f6fb;
              span {
                color: #040e2c;
                &:last-child {
                  background-color: #fff;
                  color: #040e2c;
                  font-weight: 500;
                }
              }
            }
          }
        }
      }
      .s3-right {
        text-align: center;
        order: -1;
        .h2 {
          color: #040e2c;
        }
        .s3-desc {
          margin-top: 4rem;
          font-size: 12rem;
          font-family: PingFang SC-Regular;
          line-height: 17rem;
          color: #4f566b;
        }
        .s3-rating-box {
          max-width: 292rem;
          margin-inline: auto;
          margin-top: 16rem;
          padding: 12rem 0;
          background: #00245e;
          border-radius: 8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12rem;
          .s3-star {
            display: flex;
            gap: 10rem;
            img {
              width: 26rem;
              flex-shrink: 0;
            }
          }
          .s3-rating-text {
            font-weight: 500;
            font-size: 16rem;
          }
        }
        .s3-info {
          margin-top: 12rem;
          font-family: PingFang SC-Regular;
          font-size: 16rem;
          color: #4f566b;
        }
      }
    }
  }
  .s4 {
    padding-block: 32rem;
    .s4-container {
      .h2 {
        text-align: center;
        color: #040e2c;
      }
      .s4-desc {
        margin-top: 4rem;
        font-size: 12rem;
        color: #4f566b;
        text-align: center;
        font-family: PingFang SC-Regular;
      }
      .s4-list {
        margin-top: 32rem;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16rem;
        .s4-item {
          min-height: 126rem;
          padding: 12rem;
          border-radius: 12rem;
          box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
          background-color: #fff;
          .s4-item-head {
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
            font-family: PingFang SC-Regular;
          }
        }
      }
    }
  }
  .s5 {
    position: relative;
    background-color: #000;
    .s5-container {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      text-align: center;
      padding-top: 30rem;
      .h2 {
        color: #fff;
        font-size: 20rem;
        line-height: 1.4;
      }
      .s5-desc {
        margin-top: 6rem;
        font-size: 12rem;
        color: #fff;
      }
      .s5-list {
        margin-top: 17rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 40rem;
        padding: 10rem;
        background: rgba(255, 255, 255, 0.04);
        border-radius: 12rem;
        border: 1px solid #ffffff4c;
        backdrop-filter: blur(5rem);
        .s5-item {
          .s5-item-head {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8rem;
            font-size: 16rem;
            font-weight: 500;
            img {
              width: 20rem;
            }
          }
          .s5-item-desc {
            margin-top: 2rem;
            font-size: 12rem;
            line-height: 26rem;
            font-family: PingFang SC-Regular;
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .about .s1 .s1-container .s1-list {
    gap: 10rem;
  }
  .about .s5 .s5-container {
    padding-top: 0rem;
  }
}
</style>
