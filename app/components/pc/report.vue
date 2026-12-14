<script lang="ts" setup>
import { getReportNonForm } from '~/api/web';

const props = defineProps<{
  navList?: {
    path: string;
    title: string;
  }[];
  isFedMeeting?: boolean;
  request?: typeof getReportNonForm;
}>();
const localePath = useLocalePath();
const dataList = ref<any[]>([]);
// 当前页码
const currentPage = ref(1);
// 每页条数，默认为6条/页
const pageSize = ref(6);
// 总数据量（示例使用50页 * 6条 = 300条，可根据实际修改）
const total = ref(20);

// 每页条数变化时的回调
function handleSizeChange(_val: any) {
  getList();
}

// 当前页码变化时的回调
function handleCurrentChange(_val: any) {
  getList();
}
function getList() {
  const params: {
    pageSize: number;
    pageNum: number;
    code: string;
  } = {
    pageSize: pageSize.value,
    pageNum: currentPage.value,
    code: props.isFedMeeting ? 'fedMeeting' : 'nonFarmPayrolls'
  };
  if (props.request) {
    return props.request(params).then((res: any) => {
      total.value = res.total;
      dataList.value = res.rows;
    });
  }
  else {
    return getReportNonForm(params).then((res: any) => {
      total.value = res.total;
      dataList.value = res.rows;
    });
  }
}
function toLink(id: number) {
  if (props.isFedMeeting) {
    navigateTo(localePath(`/market/fomc/report/${id}`));
  }
  else {
    navigateTo(localePath(`/market/nfp/report/${id}`));
  }
}
await getList();
</script>

<template>
  <div class="report">
    <section class="report-1">
      <div class="report-1-container w1200">
        <div class="nav-bars">
          <template
            v-for="(item, index) in props.navList"
            :key="item.path"
          >
            <NuxtLink
              v-if="index !== props.navList.length - 1"
              class="nav-bar"
              :to="item.path"
            >
              {{ item.title }}
            </NuxtLink>
            <span v-else>
              {{ item.title }}
            </span>
          </template>
        </div>
        <div class="report-1-content ">
          <div class="report-1-list">
            <div
              v-for="(value, index) in dataList"
              :key="index"
              class="report-1-item"
              @click="toLink(value.id)"
            >
              <div class="report-1-item-img">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="value.img"
                />
              </div>
              <div class="report-1-item-text">
                <div class="report-1-item-title">
                  {{ value.title }}
                </div>
                <div
                  class="report-1-item-desc"
                  v-html="lazyLoadHtmlImages(value.content?.replace?.(/<[^>]*>/g, ''))"
                />
              </div>
            </div>
          </div>
          <seo-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[6, 12, 24, 48]"
            :total="total || 0"
            layout="sizes, prev, pager, next"
            background
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.report {
  padding-top: 100rem;
  background-color: #f8f8f8;
  .report-1 {
    padding-block: 50rem;
    .nav-bars {
      display: flex;
      align-items: center;
      gap: 5rem;
      font-size: 16rem;
      font-family: 'PingFang SC-Regular';
      font-weight: 400;
      color: #4f566b;

      .nav-bar {
        &:hover {
          color: #006cf6;
        }
      }
      span {
        color: #040e2c;
      }
    }
    .report-1-content {
      margin-top: 32rem;
      .report-1-list {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 50rem 36rem;
        .report-1-item {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          padding: 8rem;
          border-radius: 16rem;
          text-align: left;
          background: #fff;
          position: relative;

          &-img {
            height: 248rem;
            border-radius: 16rem;
            overflow: hidden;
            img {
              height: 100%;
            }
          }
          &-text {
            flex: 1;
            padding: 24rem 16rem;
            display: flex;
            flex-direction: column;
            gap: 12rem;
            .report-1-item-title {
              color: #040e2c;
              font-size: 20rem;
              line-height: 1.4;
              font-weight: 600;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              -webkit-line-clamp: 1;
              overflow: hidden;
            }
            .report-1-item-desc {
              color: #4f566b;
              font-size: 16rem;
              opacity: 0.7;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              -webkit-line-clamp: 2;
              overflow: hidden;
            }
          }
        }
      }
    }
  }
}
</style>
