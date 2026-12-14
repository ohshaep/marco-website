import { c as defineEventHandler } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'vue';
import 'consola';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'node:url';
import 'nuxtseo-shared/utils';
import 'node:crypto';
import 'unhead/server';
import 'unhead/utils';
import 'unhead/plugins';
import 'nostics';
import 'vue/server-renderer';
import 'vue-bundle-renderer/runtime';
import 'unhead/legacy';
import 'ipx';

const apiBase = (process.env.NUXT_PUBLIC_API_BASE || "https://crmapi.intf2.top/api").replace(/\/$/, "");
const sitemap = defineEventHandler(async () => {
  const academy = await $fetch(`${apiBase}/web/investment/list/one-three`);
  const codeList = [];
  const academyCodeList = academy.data.flatMap((item) => {
    const tempArray = item.investmentClass.map((a) => {
      const url = `/academy/${item.code}/${a.code}`;
      codeList.push({ url, code: a.code });
      return {
        loc: url,
        _i18nTransform: true
      };
    });
    return tempArray;
  });
  const classroomPagesResults = await Promise.all(
    codeList.map(async ({ url, code }) => {
      const res = await $fetch(`https://apiweb.macrope.cc/api/web/investment/codeList?code=${code}`);
      if (!res || !res.data)
        return [];
      const data = res.data;
      const records = Array.isArray(data == null ? void 0 : data.records) ? data.records : [];
      return records.map((item) => ({
        loc: `${url}/${item.id}`,
        _i18nTransform: true
      }));
    })
  );
  const agreement = [];
  for (let index = 1; index < 5; index++) {
    agreement.push({
      loc: `/about/agreement/${index}`,
      _i18nTransform: true
    });
  }
  const video = await $fetch(`${apiBase}/web/video/home`);
  const videoCodeList = [];
  const videoList = video.data.map((item) => {
    videoCodeList.push(item.typeId);
    return { loc: `/academy/video/${item.typeId}`, _i18nTransform: true };
  });
  const videoDetailList = await Promise.all(
    videoCodeList.map(async (item) => {
      try {
        const tempData = await $fetch(`${apiBase}/web/video/list?typeId=${item}`);
        return (tempData.ids || []).map((id) => ({
          loc: `/academy/videotext/${id}`,
          _i18nTransform: true
        }));
      } catch (error) {
        console.error(`\u83B7\u53D6 ${item} \u7684\u6587\u7AE0\u5217\u8868\u5931\u8D25`, error);
        return [];
      }
    })
  );
  const helpTypeList = await $fetch(`${apiBase}/web/problem/type/typeList`);
  const helpList = helpTypeList.data.map((item) => {
    return { loc: `/help/${item.id}`, _i18nTransform: true };
  });
  const flash = await $fetch(`${apiBase}/web/advisoryoropinion/list`, {
    method: "POST",
    body: {
      typeId: "2"
    }
  });
  const flashList = flash.ids.map((item) => {
    return { loc: `/market/flash/${item}`, _i18nTransform: true };
  });
  const news = await $fetch(`${apiBase}/official/website/news/web`);
  const newsList = news.ids.map((item) => {
    return { loc: `/market/news/${item}`, _i18nTransform: true };
  });
  const notice = await $fetch(`${apiBase}/web/announcement/list`);
  const noticeList = notice.ids.map((item) => {
    return { loc: `/about/notice/${item}`, _i18nTransform: true };
  });
  return [
    ...videoList,
    ...videoDetailList.flat(),
    ...helpList,
    ...flashList,
    ...newsList,
    ...noticeList,
    ...academyCodeList,
    ...classroomPagesResults.flat(),
    ...agreement
  ];
});

export { sitemap as default };
//# sourceMappingURL=sitemap.mjs.map
