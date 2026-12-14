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
          src="https://jyweb.hdbtkj.com/web/macro/about-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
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
              :navigation="{
                nextEl: '.s2-swiper .custom-next',
                prevEl: '.s2-swiper .custom-prev',
              }"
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
            <div class="custom-prev">
              <SvgIcon
                name="swiper-prev1"
                size="34rem"
              />
            </div>
            <div class="custom-next ">
              <SvgIcon
                name="swiper-next1"
                size="34rem"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <div class="s3-left">
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/about-3-img1.webp"
            />
            <div class="s3-item-tag">
              HKG
            </div>
            <div class="s3-item-country">
              {{ t('about.regulation.hkgx.country') }}
            </div>
            <div class="s3-item-title">
              HKGK
            </div>
            <div class="s3-item-info">
              <span>{{ t('about.regulation.licenseType') }}</span>
              <span>{{ t('about.regulation.hkgx.license') }}</span>
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.hkgx.description') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/about-3-img2.webp"
            />
            <div class="s3-item-tag">
              AUS
            </div>
            <div class="s3-item-country">
              {{ t('about.regulation.asic.country') }}
            </div>
            <div class="s3-item-title">
              ASIC
            </div>
            <div class="s3-item-info">
              <span>{{ t('about.regulation.licenseType') }}</span>
              <span>{{ t('about.regulation.asic.license') }}</span>
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.asic.description') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/about-3-img3.webp"
            />
            <div class="s3-item-tag">
              SYC
            </div>
            <div class="s3-item-country">
              {{ t('about.regulation.fsa.country') }}
            </div>
            <div class="s3-item-title">
              FSA
            </div>
            <div class="s3-item-info">
              <span>{{ t('about.regulation.licenseType') }}</span>
              <span>{{ t('about.regulation.fsa.license') }}</span>
            </div>
            <p class="s3-item-desc">
              {{ t('about.regulation.fsa.description') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/about-3-img4.webp"
            />
            <div class="s3-item-tag">
              NZL
            </div>
            <div class="s3-item-country">
              {{ t('about.regulation.fspr.country') }}
            </div>
            <div class="s3-item-title">
              FSPR
            </div>
            <div class="s3-item-info">
              <span>{{ t('about.regulation.licenseType') }}</span>
              <span>{{ t('about.regulation.fspr.license') }}</span>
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
            <div class="s3-rating">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/s3-rating-star.webp"
              />Wikifx：9.23
            </div>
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
          </div>
          <p class="s3-info">
            {{ t('about.regulation.rating') }}
          </p>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w1200">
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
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
                size="50rem"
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
        <div class="w1200">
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
          src="https://jyweb.hdbtkj.com/web/macro/about-5-bg.webp"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.about {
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
      padding-top: 200rem;
      text-align: center;
      .banner-title {
        font-weight: 600;
        text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
        color: #fff;
      }
      .s1-desc {
        margin-top: 30rem;
        font-size: 28rem;
        text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
        font-weight: 500;
      }
      .s1-list {
        margin-top: 60rem;
        display: flex;
        justify-content: center;
        gap: 130rem;
        .s1-item {
          .s1-item-num {
            font-size: 40rem;
            line-height: 60rem;
            color: #ffc100;
            font-weight: 500;
            text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
            span {
              font-size: 26rem;
            }
          }
          .s1-item-title {
            font-size: 26rem;
            text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.75);
          }
        }
      }
    }
  }
  .s2 {
    padding-block: 100rem;
    .s2-container {
      display: flex;
      gap: 88rem;
      justify-content: space-between;
      align-items: center;
      .s2-left {
        width: 450rem;
        flex-shrink: 0;
        .h2 {
          color: #040e2c;
          padding-bottom: 12rem;
          position: relative;
          &::after {
            content: '';
            position: absolute;

            bottom: 0;
            left: 0;
            width: 350rem;
            height: 2rem;
            background: linear-gradient(90deg, rgba(0, 36, 94, 1), rgba(0, 36, 94, 0));
          }
        }
        .s2-text {
          margin-top: 50rem;
          p {
            font-size: 20rem;
            color: #4f566b;
            line-height: 26rem;
            font-family: PingFang SC-Regular;
            margin-bottom: 30rem;
            font-weight: 400;
          }
        }
      }
      .s2-right {
        position: relative;
        flex: 1;
        .s2-swiper {
          width: 662rem;
          .s2-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 32rem;
            .s2-item {
              padding-top: 53rem;
              background-color: #fff;
              border-radius: 20rem;
              box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.1);
              min-height: 294rem;
              display: flex;
              flex-direction: column;
              align-items: center;
              img {
                width: 233rem;
              }
              .s2-item-title {
                margin-top: 33rem;
                font-weight: 500;
                font-size: 16rem;
                color: #040e2c;
              }
              .s2-item-desc {
                font-family: PingFang SC-Regular;
                font-size: 16rem;
                color: #4f566b;
                opacity: 0.7;
                width: 280rem;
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
    .s3-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .s3-left {
        width: 700rem;
        flex-shrink: 0;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 32rem 50rem;
        .s3-item {
          background-color: #fff;
          border-radius: 20rem;
          padding-block: 30rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          img {
            width: 45rem;
          }
          .s3-item-tag {
            margin-top: 7rem;
            font-size: 14rem;
            font-family: PingFang SC-Regular;
            color: #4f566b;
          }
          .s3-item-country {
            font-size: 16rem;
            font-family: PingFang SC-Regular;
            color: #040e2c;
          }
          .s3-item-title {
            margin-top: 7rem;
            font-size: 40rem;
            font-family: var(--font-bold);
            color: #040e2c;
          }
          .s3-item-info {
            margin-top: 10rem;
            display: flex;
            border-radius: 74rem;
            overflow: hidden;
            background: #ffffff;
            outline: 1px solid #d4d9e2;
            font-size: 16rem;
            color: #5c514b;
            font-family: PingFang SC-Regular;
            span {
              min-width: 87rem;
              text-align: center;
              padding-block: 5rem;
              &:last-child {
                background: #bbc4d3;
                color: #fff;
              }
            }
          }
          .s3-item-desc {
            margin-top: 18rem;
            font-weight: 500;
            font-size: 16rem;
            color: #4f566b;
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
        .h2 {
          color: #040e2c;
          padding-bottom: 12rem;
          position: relative;
          &::after {
            content: '';
            position: absolute;

            bottom: 0;
            left: 0;
            width: 350rem;
            height: 2rem;
            background: linear-gradient(90deg, rgba(0, 36, 94, 1), rgba(0, 36, 94, 0));
          }
        }
        .s3-desc {
          margin-top: 50rem;
          font-size: 20rem;
          font-family: PingFang SC-Regular;
          line-height: 1.3;
          color: #4f566b;
        }
        .s3-rating-box {
          max-width: 263rem;
          margin-top: 26rem;
          padding: 28rem 22rem 26rem;
          background: #00245e;
          border-radius: 16rem;
          .s3-rating {
            display: flex;
            align-items: center;
            gap: 2rem;
            font-size: 20rem;
            font-weight: 500;
            color: #fff;
            img {
              width: 30rem;
              flex-shrink: 0;
            }
          }
          .s3-star {
            margin-top: 26rem;
            display: flex;
            gap: 8rem;
            img {
              width: 25rem;
              flex-shrink: 0;
            }
          }
        }
        .s3-info {
          margin-top: 24rem;
          font-family: PingFang SC-Regular;
          color: #4f566b;
        }
      }
    }
  }
  .s4 {
    margin-top: 120rem;
    padding-bottom: 100rem;
    .s4-container {
      .h2 {
        text-align: center;
      }
      .s4-desc {
        margin-top: 16rem;
        font-size: 20rem;
        color: #4f566b;
        text-align: center;
      }
      .s4-list {
        margin-top: 50rem;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 50rem 75rem;
        .s4-item {
          min-height: 173rem;
          padding: 21rem 32rem 0;
          border-radius: 20rem;
          box-shadow: 0px 0px 36px 0px rgba(201, 201, 201, 0.1);
          background-color: #fff;
          .s4-item-head {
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
            font-family: PingFang SC-Regular;
          }
          &:hover {
            background: #00245e;
            .s4-item-head {
              color: #fff;
              .s4-item-title {
                color: #fff;
              }
            }
            .s4-item-desc {
              color: #fff;
            }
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
      padding-top: 94rem;
      .h2 {
        color: #fff;
      }
      .s5-desc {
        margin-top: 16rem;
        font-size: 20rem;
        color: #fff;
      }
      .s5-list {
        margin-top: 50rem;
        width: 787rem;
        margin-inline: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 54rem 100rem;
        background: rgba(255, 255, 255, 0.04);
        border-radius: 16rem;
        border: 1px solid #ffffff4c;
        backdrop-filter: blur(5rem);
        .s5-item {
          .s5-item-head {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8rem;
            font-size: 20rem;
            font-weight: 500;
            img {
              width: 30rem;
            }
          }
          .s5-item-desc {
            margin-top: 12rem;
            font-size: 20rem;
            font-family: PingFang SC-Regular;
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .about .s1 .s1-container {
    padding-top: 160rem;
    .s1-desc {
      width: 1200rem;
      margin-inline: auto;
    }
  }
  .about .s2 .s2-container .s2-right .s2-swiper .s2-list .s2-item .s2-item-title {
    padding-inline: 10rem;
    text-align: center;
  }
  .about .s3 .s3-container {
    gap: 40rem;
    .s3-left .s3-item .s3-item-desc {
      padding-inline: 20rem;
      text-align: center;
    }
  }
}
</style>
