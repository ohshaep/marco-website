<script lang="ts" setup>
const { t } = useI18n();
</script>

<template>
  <main class="award-shonors">
    <section class="s1">
      <div class="s1-container">
        <div class="w1200">
          <h1 class="banner-title">
            {{ t('awards.hero.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('awards.hero.description') }}
          </p>
          <div class="s1-rating-box">
            <div class="s1-rating">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/s3-rating-star.webp"
              />Wikifx：9.23
            </div>
            <div class="s1-star">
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
          <p class="s1-info">
            {{ t('awards.hero.rating') }}
          </p>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/award-shonors-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <h3 class="s2-title">
          {{ t('awards.historyTitle') }}
        </h3>
        <div class="s2-list">
          <div class="s2-item">
            <div class="s2-item-num">
              2026
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img1.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_1') }}
                </h4>
                <p class="s2-item-li-desc">
                  Global Broker of the Year 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img2.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_2') }}
                </h4>
                <p class="s2-item-li-desc">
                  Most Trusted FX Broker 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img3.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_3') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 32rem;"
                >
                  Best Multi-Asset Trading Platform 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img4.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_4') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Execution Venue 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img5.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_5') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Copy Trading Platform 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img6.webp"
                  />
                </div>
                <h4
                  class="s2-item-li-title"
                  style="padding-inline: 32rem;"
                >
                  {{ t('awards.items.2026_6') }}
                </h4>
                <p class="s2-item-li-desc">
                  Overall Best-in-Class Broker 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img7.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2026_7') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 36rem;"
                >
                  Most Transparent & Low Spread Broker 2026
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img8.webp"
                  />
                </div>
                <h4
                  class="s2-item-li-title"
                  style="padding-inline: 32rem;"
                >
                  {{ t('awards.items.2026_8') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 32rem;"
                >
                  Best Fintech & Technology Provider 2026
                </p>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <div class="s2-item-num">
              2025
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img9.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2025_1') }}
                </h4>
                <p class="s2-item-li-desc">
                  Global FX Broker of the Year 2025
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img10.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2025_2') }}
                </h4>
                <p class="s2-item-li-desc">
                  Most Transparent FX Broker 2025
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img11.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2025_3') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 32rem;"
                >
                  Best Multi-Asset Trading Platform 2025
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img12.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2025_4') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Trading Execution 2025
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img13.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2025_5') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Tech for Brokers 2025
                </p>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <div class="s2-item-num">
              2024
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img14.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2024_1') }}
                </h4>
                <p class="s2-item-li-desc">
                  Global FX Broker of the Year 2024
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img15.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2024_2') }}
                </h4>
                <p class="s2-item-li-desc">
                  Most Trusted Broker 2024
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img16.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2024_3') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Mobile Trading App 2024
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img17.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2024_4') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best B2B Liquidity Provider 2024
                </p>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <div class="s2-item-num">
              2023
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img18.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2023_1') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 32rem;"
                >
                  Best Multi-Asset Trading Platform 2023
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img19.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2023_2') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 32rem;"
                >
                  Best Social & Copy Trading Platform 2023
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img20.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2023_3') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Trading Execution 2023
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img21.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2023_4') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Customer Support 2023
                </p>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <div class="s2-item-num">
              2021
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img22.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2021_1') }}
                </h4>
                <p class="s2-item-li-desc">
                  Global FX Broker of the Year 2021
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img23.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2021_2') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best ECN Broker 2021
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img24.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2021_3') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Low Spread Broker 2021
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img25.webp"
                  />
                </div>
                <h4
                  class="s2-item-li-title"
                  style="padding-inline: 32rem;"
                >
                  {{ t('awards.items.2021_4') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best FinTech Provider 2021
                </p>
              </div>
            </div>
          </div>
          <div class="s2-item">
            <div class="s2-item-num">
              2019
            </div>
            <div class="s2-item-ul">
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img26.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2019_1') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Global Retail Broker 2019
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img27.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2019_2') }}
                </h4>
                <p class="s2-item-li-desc">
                  Best Trading Software 2019
                </p>
              </div>
              <div class="s2-item-li">
                <div class="s2-item-li-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/award-shonors-2-img28.webp"
                  />
                </div>
                <h4 class="s2-item-li-title">
                  {{ t('awards.items.2019_3') }}
                </h4>
                <p
                  class="s2-item-li-desc"
                  style="padding-inline: 36rem;"
                >
                  Best Broker in Emerging Markets 2019
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <h2 class="h2">
          {{ t('awards.advantages.title') }}
        </h2>
        <div class="s3-list">
          <div class="s3-item">
            <h4 class="s3-item-title">
              {{ t('awards.advantages.cost.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('awards.advantages.cost.description') }}
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/award-shonors-3-img1.webp"
            />
          </div>
          <div class="s3-item">
            <h4 class="s3-item-title">
              {{ t('awards.advantages.leverage.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('awards.advantages.leverage.description') }}
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/award-shonors-3-img2.webp"
            />
          </div>
          <div class="s3-item">
            <h4 class="s3-item-title">
              {{ t('awards.advantages.compliance.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('awards.advantages.compliance.description') }}
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/award-shonors-3-img3.webp"
            />
          </div>
          <div class="s3-item">
            <h4 class="s3-item-title">
              {{ t('awards.advantages.products.title') }}
            </h4>
            <p class="s3-item-desc">
              {{ t('awards.advantages.products.description') }}
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/award-shonors-3-img4.webp"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.award-shonors {
  padding-top: 64rem;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      width: 100%;
      padding-top: 140rem;
      .banner-title {
        color: #fff;
      }
      .s1-desc {
        margin-top: 16rem;
        font-size: 24rem;
        color: rgba(255, 255, 255, 0.7);
        font-family: PingFang SC-Regular;
        width: 606rem;
      }
      .s1-rating-box {
        max-width: 263rem;
        margin-top: 131rem;
        padding: 28rem 22rem 26rem;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(8rem);
        border-radius: 16rem;
        .s1-rating {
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
        .s1-star {
          margin-top: 26rem;
          display: flex;
          gap: 8rem;
          img {
            width: 25rem;
            flex-shrink: 0;
          }
        }
      }
      .s1-info {
        margin-top: 20rem;
        font-family: PingFang SC-Regular;
        line-height: 26rem;
      }
    }
  }
  .s2 {
    padding-block: 50rem;
    background: #f8f8f8;
    .s2-title {
      font-weight: 500;
      font-size: 28rem;
      color: #040e2c;
      display: flex;
      align-items: center;
      gap: 16rem;
      &::before {
        content: '';
        display: inline-block;
        width: 8rem;
        height: 30rem;
        background-color: #00245e;
        border-radius: 11rem;
      }
    }
    .s2-list {
      margin-top: 32rem;
      display: flex;
      flex-direction: column;
      gap: 100rem;
      position: relative;
      &::before {
        content: '';
        position: absolute;
        width: 2rem;
        height: calc(100% - 13rem);
        background-color: #ececec;
        left: 59.5rem;
        top: 13rem;
      }
      .s2-item {
        display: flex;
        align-items: flex-start;
        gap: 50rem;

        .s2-item-num {
          color: #00245e;
          font-size: 20rem;
          display: flex;
          gap: 10rem;
          align-items: center;
          &::after {
            content: '';
            width: 12rem;
            height: 12rem;
            border-radius: 50%;
            background: #00245e;
            position: relative;
            z-index: 1;
          }
        }
        .s2-item-ul {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32rem;
          text-align: center;
          .s2-item-li {
            padding: 42rem 0 20rem;
            border-radius: 20rem;
            background-color: #fff;
            min-height: 234rem;
            &:hover {
              box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
            }
            .s2-item-li-img {
              padding-inline: 32rem;
            }

            .s2-item-li-title {
              margin-top: 25rem;
              color: #040e2c;
              font-size: 12rem;
              font-weight: 500;
            }
            .s2-item-li-desc {
              margin-top: 4rem;
              font-size: 12rem;
              color: #4f566b;
              opacity: 0.7;
              font-family: PingFang SC-Regular;
            }
          }
        }
      }
    }
  }
  .s3 {
    padding-block: 100rem;
    text-align: center;
    .s3-list {
      margin-top: 50rem;
      display: flex;
      flex-wrap: wrap;
      gap: 50rem;
      text-align: left;
      .s3-item {
        position: relative;
        padding: 32rem;
        background: #f3f6fb;
        border-radius: 16rem;
        min-height: 200rem;
        img {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 138rem;
        }

        .s3-item-title {
          font-size: 28rem;
          font-weight: 500;
          color: #040e2c;
        }
        .s3-item-desc {
          margin-top: 16rem;
          font-family: PingFang SC-Regular;
          color: #4f566b;
          font-size: 16rem;
        }
        &:first-child,
        &:last-child {
          width: 743rem;
        }
        &:nth-child(2),
        &:nth-child(3) {
          width: 403rem;
          flex: 1;
          .s3-item-desc {
            width: 224rem;
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .award-shonors .s1 .s1-container .s1-rating-box {
    margin-top: 80rem;
  }
}
</style>
