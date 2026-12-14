<script lang="ts" setup>
const { t } = useI18n();
</script>

<template>
  <main class="award-shonors">
    <section class="s1">
      <div class="s1-container">
        <div class="w375">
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
              />
            </div>
            <span class="s1-rating-text">Wikifx</span>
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
            <span>9.23</span>
          </div>
          <p class="s1-info">
            {{ t('awards.hero.rating') }}
          </p>
          <div class="s1-img">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/h5-award-shonors-1-img.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w375">
        <h3 class="s2-title">
          {{ t('awards.historyTitle') }}
        </h3>
        <div class="s2-list">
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
            >
              {{ t('awards.items.2026_8') }}
            </h4>
            <p
              class="s2-item-li-desc"
            >
              Best Fintech & Technology Provider 2026
            </p>
          </div>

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
            >
              {{ t('awards.items.2021_4') }}
            </h4>
            <p class="s2-item-li-desc">
              Best FinTech Provider 2021
            </p>
          </div>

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
            >
              Best Broker in Emerging Markets 2019
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w375">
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
  background: #f8f8f8;
  .s1 {
    padding-block: 32rem;
    background: linear-gradient(180deg, #001232 0%, #011746 100%);
    .s1-container {
      .banner-title {
        color: #fff;
        font-size: 24rem;
        line-height: 34rem;
        text-align: center;
      }
      .s1-desc {
        margin-top: 6rem;
        font-size: 14rem;
        color: rgba(255, 255, 255, 0.7);
        font-family: PingFang SC-Regular;
        margin-inline: 8rem;
        text-align: center;
      }
      .s1-rating-box {
        width: fit-content;
        margin-top: 20rem;
        margin-inline: auto;
        padding: 18rem 20rem;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(8rem);
        border-radius: 12rem;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8rem;
        font-size: 16rem;
        outline: 1rem solid #48587b;
        .s1-rating {
          display: flex;
          align-items: center;
          gap: 2rem;
          font-size: 20rem;
          font-weight: 500;
          color: #fff;
          img {
            width: 20rem;
            flex-shrink: 0;
          }
        }
        .s1-star {
          display: flex;
          gap: 4rem;
          img {
            width: 24rem;
            flex-shrink: 0;
          }
        }
      }
      .s1-info {
        font-size: 14rem;
        margin-top: 20rem;
        font-family: PingFang SC-Regular;
        line-height: 26rem;
        text-align: center;
      }
      .s1-img {
        margin-top: 20rem;
        width: 257rem;
        margin-inline: auto;
      }
    }
  }
  .s2 {
    padding-block: 32rem;

    .s2-title {
      font-weight: 500;
      font-size: 24rem;
      color: #040e2c;
      text-align: center;
    }
    .s2-list {
      margin-top: 32rem;
      display: grid;
      gap: 16rem;
      grid-template-columns: repeat(2, 1fr);

      .s2-item-li {
        padding: 24rem 0 6rem;
        border-radius: 12rem;
        background-color: #fff;
        min-height: 177rem;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
        .s2-item-li-img {
          padding-inline: 20rem;
        }

        .s2-item-li-title {
          margin-top: 16rem;
          color: #040e2c;
          font-size: 12rem;
          font-weight: 500;
          text-align: center;
        }
        .s2-item-li-desc {
          text-align: center;
          margin-top: 2rem;
          font-size: 12rem;
          color: #4f566b;
          opacity: 0.7;
          font-family: PingFang SC-Regular;
        }
      }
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
      display: flex;
      flex-direction: column;
      gap: 20rem;
      text-align: left;
      .s3-item {
        position: relative;
        padding: 16rem;
        background: #f3f6fb;
        border-radius: 8rem;
        min-height: 95rem;
        box-shadow: 0px 0px 15px 0px rgba(201, 201, 201, 0.25);
        img {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 67rem;
        }

        .s3-item-title {
          font-size: 16rem;
          font-weight: 500;
          color: #040e2c;
        }
        .s3-item-desc {
          margin-top: 8rem;
          font-family: PingFang SC-Regular;
          color: #4f566b;
          font-size: 12rem;
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .award-shonors .s3 .s3-list .s3-item .s3-item-desc {
    padding-right: 50rem;
  }
}
</style>
