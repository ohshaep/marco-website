<script lang="ts" setup>
const { t } = useI18n();

function toggleActive(e: Event) {
  // 获取按钮的父元素（也就是 .s6-item）
  const parent = (e.target as HTMLElement).closest('.s6-item');
  if (parent) {
    // 切换 active 类
    parent.classList.toggle('active');
  }
}
const form = reactive({
  one: 0,
  two: 0,
  three: 0,
  four: 0,
  result: 0
});
function getResult() {
  form.result = form.one * 30 + form.two * 7 + form.three * 2 + form.four * 2;
}
const { toService } = useToLink();
</script>

<template>
  <main class="invite">
    <section class="s1">
      <div class="s1-container">
        <div class="w1200">
          <h1 class="banner-title">
            {{ t('invitePage.hero.title') }}
          </h1>
          <p class="s1-desc mt-80">
            {{ t('invitePage.hero.description') }}
          </p>
          <button
            class="s1-btn"
            @click="toService"
          >
            {{ t('invitePage.hero.action') }}
          </button>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/intive-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <div class="s2-list">
          <div class="s2-item">
            <h4 class="s2-item-title">
              {{ t('invitePage.stats.partners') }}
            </h4>
            <p class="s2-item-num">
              76000+
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-2-img1.webp"
            />
          </div>
          <div class="s2-item">
            <h4 class="s2-item-title">
              {{ t('invitePage.stats.countries') }}
            </h4>
            <p class="s2-item-num">
              120+
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-2-img2.webp"
            />
          </div>
          <div class="s2-item">
            <h4 class="s2-item-title">
              {{ t('invitePage.stats.rewards') }}
            </h4>
            <p class="s2-item-num">
              $180,000+
            </p>
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-2-img3.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <h2 class="h2">
          {{ t('invitePage.how.title') }}
        </h2>
        <div class="s3-list">
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-3-img1.webp"
            />
            <div class="s3-item-num">
              1
            </div>
            <h3 class="s3-item-title">
              {{ t('invitePage.how.share.title') }}
            </h3>
            <p class="s3-item-desc">
              {{ t('invitePage.how.share.description') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-3-img2.webp"
            />
            <div class="s3-item-num">
              2
            </div>
            <h3 class="s3-item-title">
              {{ t('invitePage.how.register.title') }}
            </h3>
            <p class="s3-item-desc">
              {{ t('invitePage.how.register.description') }}
            </p>
          </div>
          <div class="s3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/intive-3-img3.webp"
            />
            <div class="s3-item-num">
              3
            </div>
            <h3 class="s3-item-title">
              {{ t('invitePage.how.commission.title') }}
            </h3>
            <p class="s3-item-desc">
              {{ t('invitePage.how.commission.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="s4">
      <div class="s4-container w1200">
        <h2 class="h2">
          {{ t('invitePage.rewards.title') }}
        </h2>
        <div class="s4-list">
          <div class="s4-item">
            <div class="s4-item-num">
              01
            </div>
            <h4 class="s4-item-title">
              {{ t('invitePage.rewards.invite.title') }}
            </h4>
            <p class="s4-item-desc">
              {{ t('invitePage.rewards.invite.description') }}
            </p>
            <div class="s4-item-price">
              <span>$30</span>{{ t('invitePage.rewards.perPerson') }}
            </div>
          </div>
          <div class="s4-item">
            <div class="s4-item-num">
              02
            </div>
            <h4 class="s4-item-title">
              {{ t('invitePage.rewards.level1.title') }}
            </h4>
            <p class="s4-item-desc">
              {{ t('invitePage.rewards.level1.description') }}
            </p>
            <div class="s4-item-price">
              <span>$7</span>{{ t('invitePage.rewards.perLot') }}
            </div>
          </div>
          <div class="s4-item">
            <div class="s4-item-num">
              03
            </div>
            <h4 class="s4-item-title">
              {{ t('invitePage.rewards.level2.title') }}
            </h4>
            <p class="s4-item-desc">
              {{ t('invitePage.rewards.level2.description') }}
            </p>
            <div class="s4-item-price">
              <span>$2</span>{{ t('invitePage.rewards.perLot') }}
            </div>
          </div>
          <div class="s4-item">
            <div class="s4-item-num">
              04
            </div>
            <h4 class="s4-item-title">
              {{ t('invitePage.rewards.self.title') }}
            </h4>
            <p class="s4-item-desc">
              {{ t('invitePage.rewards.self.description') }}
            </p>
            <div class="s4-item-price">
              <span>$2</span>{{ t('invitePage.rewards.perLot') }}
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="s5">
      <div class="s5-container w1200">
        <h2 class="h2">
          {{ t('invitePage.calculator.title') }}
        </h2>
        <p class="s5-desc">
          {{ t('invitePage.calculator.description') }}
        </p>
        <div class="s5-form">
          <div class="s5-form-list">
            <div class="s5-form-item">
              <div class="s5-form-item-label">
                {{ t('invitePage.calculator.invites') }}
              </div>
              <input
                v-model="form.one"
                type="number"
                :placeholder="t('invitePage.calculator.placeholderLots')"
              >
            </div>
            <div class="s5-form-item">
              <div class="s5-form-item-label">
                {{ t('invitePage.calculator.level1') }}
              </div>
              <input
                v-model="form.two"
                type="number"
                :placeholder="t('invitePage.calculator.placeholderLots')"
              >
            </div>
            <div class="s5-form-item">
              <div class="s5-form-item-label">
                {{ t('invitePage.calculator.level2') }}
              </div>
              <input
                v-model="form.three"
                type="number"
                :placeholder="t('invitePage.calculator.placeholderPeople')"
              >
            </div>
            <div class="s5-form-item">
              <div class="s5-form-item-label">
                {{ t('invitePage.calculator.self') }}
              </div>
              <input
                v-model="form.four"
                type="number"
                :placeholder="t('invitePage.calculator.placeholderLots')"
              >
            </div>
          </div>
          <div class="s5-form-result">
            <div class="s5-form-result-desc">
              {{ t('invitePage.calculator.result') }}<span>${{ form.result }}</span>
            </div>
            <button
              class="s5-form-btn"
              @click="getResult"
            >
              {{ t('invitePage.calculator.action') }}
            </button>
          </div>
          <p class="s5-form-info">
            {{ t('invitePage.calculator.note') }}
          </p>
        </div>
      </div>
    </section>
    <section class="s6">
      <div class="s6-container w1200">
        <h2 class="h2">
          {{ t('invitePage.rules.title') }}
        </h2>
        <div class="s6-list">
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.overview.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.overview.description') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.friend.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.friend.description1') }}<br>
              {{ t('invitePage.rules.friend.description2') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.commission.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.commission.description1') }}<br>
              {{ t('invitePage.rules.commission.description2') }}<br>
              {{ t('invitePage.rules.commission.description3') }}<br>
              {{ t('invitePage.rules.commission.description4') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.settlement.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.settlement.description1') }}<br>
              {{ t('invitePage.rules.settlement.description2') }}<br>
              {{ t('invitePage.rules.settlement.description3') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.notice.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.notice.description1') }}<br>
              {{ t('invitePage.rules.notice.description2') }}<br>
              {{ t('invitePage.rules.notice.description3') }}<br>
              {{ t('invitePage.rules.notice.description4') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
          <div class="s6-item">
            <h4 class="s6-item-title">
              {{ t('invitePage.rules.risk.title') }}
            </h4>
            <div class="s6-item-desc">
              {{ t('invitePage.rules.risk.description1') }}<br>
              {{ t('invitePage.rules.risk.description2') }}<br>
              {{ t('invitePage.rules.risk.description3') }}<br>
              {{ t('invitePage.rules.risk.description4') }}
            </div>
            <button
              class="s6-item-btn"
              @click="toggleActive($event)"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s7">
      <div class="s7-container w1200">
        <h2 class="banner-title">
          {{ t('invitePage.final.line1') }}<br>
          {{ t('invitePage.final.line2') }}<span>{{ t('invitePage.final.highlight') }}</span>
        </h2>
        <button class="s7-btn">
          {{ t('invitePage.final.action') }}
        </button>
      </div>
      <div class="s7-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/invite-s7-bg.webp"
        />
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.invite {
  padding-top: 64rem;
  .s1 {
    position: relative;
    .s1-container {
      position: absolute;
      left: 0;
      top: 192rem;
      width: 100%;
      .banner-title {
        color: #fff;
      }
      .s1-desc {
        margin-top: 20rem;
        font-size: 24rem;
        color: #fff;
        opacity: 0.7;
      }
      .s1-btn {
        margin-top: 50rem;
        width: fit-content;
        background-color: #fff;
        padding: 16rem 45rem;
        border-radius: 8rem;
        font-size: 20rem;
        font-weight: 600;
        color: #00245e;
        &:hover {
          background: #006cf6;
          color: #fff;
        }
      }
    }
  }
  .s2 {
    padding-block: 100rem;
    background-color: #f8f8f8;
    .s2-list {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 75rem;
      .s2-item {
        position: relative;
        padding: 32rem;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
        background-color: #fff;
        border-radius: 20rem;
        min-height: 173rem;
        .s2-item-title {
          font-weight: 500;
          font-size: 20rem;
          color: #040e2c;
        }
        .s2-item-num {
          margin-top: 12rem;
          color: #00245e;
          font-size: 40rem;
          font-weight: bold;
          font-family: var(--font-bold);
          line-height: 49rem;
        }
        img {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 119rem;
        }
      }
    }
  }
  .s3 {
    padding-block: 120rem 112rem;
    .s3-container {
      text-align: center;
      .s3-list {
        margin-top: 50rem;
        display: flex;
        justify-content: space-between;
        .s3-item {
          width: 306rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          img {
            width: 76rem;
          }
          .s3-item-num {
            // margin-top: 12rem;
            font-size: 50rem;
            line-height: 1.2;
            color: transparent;
            background: linear-gradient(90deg, #f8f8f8 0%, #e0e0e0 100%);
            background-clip: text;
            -webkit-background-clip: text;
          }
          .s3-item-title {
            margin-top: 6rem;
            color: #040e2c;
            font-size: 26rem;
            font-weight: 500;
          }
          .s3-item-desc {
            margin-top: 12rem;
            font-size: 20rem;
            font-family: PingFang SC-Regular;
            color: #4f566b;
          }
        }
      }
    }
  }
  .s4 {
    padding-block: 100rem;
    background: #f8f8f8;
    .s4-container {
      text-align: center;
      .s4-list {
        margin-top: 50rem;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20rem;
        .s4-item {
          background: #fff;
          box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.2);
          border-radius: 20rem;
          padding: 50rem 24rem 35rem;
          position: relative;
          text-align: left;
          display: flex;
          flex-direction: column;
          min-height: 286rem;
          .s4-item-num {
            position: absolute;
            top: 16rem;
            right: 16rem;
            font-weight: 600;
            font-size: 40rem;
            line-height: 49rem;
            color: transparent;
            background: linear-gradient(90deg, #f8f8f8 0%, #e0e0e0 100%);
            background-clip: text;
            -webkit-background-clip: text;
          }
          .s4-item-title {
            font-weight: 500;
            font-size: 20rem;
            color: #040e2c;
          }
          .s4-item-desc {
            margin-top: 16rem;
            color: #4f566b;
            font-size: 16rem;
            line-height: 20rem;
          }
          .s4-item-price {
            margin-top: auto;
            font-size: 20rem;
            color: #4f566b;
            span {
              font-weight: 600;
              font-size: 36rem;
              color: #006cf6;
            }
            &::before {
              content: '';
              display: block;
              height: 1rem;
              background: linear-gradient(90deg, rgba(191, 215, 255, 1), rgba(191, 215, 255, 1));
              margin-bottom: 32rem;
            }
          }
        }
      }
    }
  }
  .s5 {
    padding-block: 100rem;
    text-align: center;
    .s5-desc {
      margin-top: 16rem;
      color: #4f566b;
      font-size: 16rem;
    }
    .s5-form {
      margin-top: 50rem;
      padding: 50rem 32rem;
      background: #f3f6fb;
      border-radius: 16rem;
      text-align: left;
      .s5-form-list {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 29rem;
        .s5-form-item {
          display: flex;
          flex-direction: column;
          gap: 16rem;
          .s5-form-item-label {
            font-weight: 500;
            font-size: 16rem;
            color: #040e2c;
          }
          input {
            padding: 14rem 16rem;
            border-radius: 6rem;
            background: #fff;
            font-size: 16rem;
            color: #040e2c;
            font-family: PingFang SC-Regular;
          }
        }
      }
      .s5-form-result {
        margin-top: 50rem;
        display: flex;
        gap: 29rem;
        .s5-form-result-desc {
          background-color: #fff;
          flex: 1;
          align-items: stretch;
          display: flex;
          align-items: center;
          gap: 12rem;
          padding-inline: 32rem;
          border-radius: 16rem;
          font-size: 20rem;
          font-family: PingFang SC-Regular;
          color: #040e2c;
          span {
            font-size: 36rem;
            font-weight: 600;
            color: #00245e;
          }
        }
        .s5-form-btn {
          padding: 27rem 83rem;
          background: #00245e;
          color: #fff;
          font-size: 24rem;
          font-weight: 500;
          border-radius: 16rem;
          &:hover {
            background: #006cf6;
            color: #fff;
          }
        }
      }
      .s5-form-info {
        margin-top: 32rem;
        text-align: center;
        color: #4f566b;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s6 {
    text-align: center;
    background: #f8f8f8;
    padding-block: 100rem;
    .s6-list {
      text-align: left;
      margin-top: 50rem;
      display: flex;
      flex-direction: column;
      gap: 20rem;
      .s6-item {
        position: relative;
        border-radius: 16rem;
        box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);
        background: #fff;
        padding: 32rem;
        text-align: left;
        .s6-item-title {
          font-size: 20rem;
          font-weight: 500;
          color: #040e2c;
        }
        .s6-item-desc {
          display: none;
          font-size: 16rem;
          color: #4f566b;
          margin-top: 16rem;
        }
        .s6-item-btn {
          position: absolute;
          right: 32rem;
          top: 30rem;
          width: 32rem;
          height: 32rem;
          background: url('https://jyweb.hdbtkj.com/web/macro/faq-show.webp') no-repeat;
          background-size: 100% 100%;
          cursor: pointer;
        }
        &.active {
          box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);
          outline: 1rem solid #00245e;
          .s6-item-btn {
            background: url('https://jyweb.hdbtkj.com/web/macro/faq-hide.webp') no-repeat;
            background-size: 100% 100%;
          }
          .s6-item-desc {
            display: block;
          }
        }
      }
    }
  }
  .s7 {
    padding-block: 50rem;
    text-align: center;
    position: relative;
    background: #051026;
    .banner-title {
      color: #fff;
      span {
        color: #006cf6;
      }
    }
    .s7-btn {
      margin-top: 30rem;
      padding: 15rem 50rem;
      background: #ffffff;
      border-radius: 8rem;
      color: #00245e;
      font-size: 20rem;
      &:hover {
        background: #006cf6;
        color: #fff;
      }
    }
    .s7-bg {
      position: absolute;
      top: 37rem;
      right: 284rem;
      width: 279rem;
    }
  }
}
</style>
