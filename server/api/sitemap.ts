const apiBase = (
  process.env.NUXT_PUBLIC_API_BASE || 'https://crmapi.intf2.top/api'
).replace(/\/$/, '');

export default defineEventHandler(async () => {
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

      // 注意：$fetch 默认在 HTTP 状态码非 2xx 时会抛出异常，不一定有 res.ok
      // 如果你需要判断，建议用 try/catch，或者确认 $fetch 返回了 ok 字段
      if (!res || !res.data)
        return []; // 容错处理

      const data = res.data;
      const records = Array.isArray(data?.records) ? data.records : [];

      return records.map((item: any) => ({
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
        // 请求后端接口
        const tempData = await $fetch<{ ids: number[] }>(`${apiBase}/web/video/list?typeId=${item}`);
        // 2. 将当前 code 下拿到的所有 id 映射成 Sitemap 需要的对象
        return (tempData.ids || []).map(id => ({
          loc: `/academy/videotext/${id}`,
          _i18nTransform: true
        }));
      }
      catch (error) {
        console.error(`获取 ${item} 的文章列表失败`, error);
        return []; // 如果某个接口挂了，返回空数组，保证整体不崩
      }
    })
  );
  const helpTypeList = await $fetch(`${apiBase}/web/problem/type/typeList`);
  const helpList = helpTypeList.data.map((item) => {
    return { loc: `/help/${item.id}`, _i18nTransform: true };
  });
  const flash = await $fetch(`${apiBase}/web/advisoryoropinion/list`, {
    method: 'POST',
    body: {
      typeId: '2'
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
