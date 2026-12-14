// api/user.ts
import http from '@/utils/http';

/**
 * 获取活动列表
 * @param status - 活动状态，0：当前活动，1：往期活动，-1全部
 * @returns 返回HTTP GET请求的结果，获取指定状态的活动列表
 */
export function getPart(status: number = 0) {
  return http.get(`/web/activity/list?status=${status}`); // 发送GET请求，携带状态参数
}

export function getInvestmentList(data: {
  pageNum?: number;
  pageSize?: number;
  code?: string;
  title?: string;
}) {
  return http.get('/web/investment/codeList', { ...data });
}
export function getTradeClassify() {
  return http.post('/web/investment/list');
}

export function getInvestmentClassify(params?: { code?: string }) {
  return http.get('/web/investment/list/one-three', { ...params });
}

export function getInvestmentNews(code: number, pageSize = 5) {
  return http.get(`/web/investment/new/list?pageSize=${pageSize}&code=${code}`);
}

export function getNewsDetails(id: number = 830) {
  return http.get(`/web/investment/info?id=${id}`);
}

export function getNewsList(id: number = 830) {
  return http.get('/web/calendar/list');
}

// 财经日历
export function getCalendarList(params: { pageSize?: number; pageNum?: number; date?: string }) {
  return http.get('/web/calendar/data', { ...params });
}

export function getCalendarIncidentList(params: {
  pageSize?: number;
  pageNum?: number;
  date?: string;
}) {
  return http.get('/web/calendar/incident', { ...params });
}
export function getCalendarHolidayList(params: {
  pageSize?: number;
  pageNum?: number;
  date?: string;
}) {
  return http.get('/web/calendar/holiday', { ...params });
}

// 首页轮播
export function getBanner() {
  return http.get('/web/banner/list');
}

// 首页新闻查询
export function getNewList(
  params: { pageSize?: number; pageNum?: number; category?: string } = {}
) {
  return http.get('/official/website/news/web', { ...params });
}
// 首页常见问题
export function getProblem(
  params: { title?: string; typeId?: number; pageSize?: number; pageNum?: number; id?: number } = {}
) {
  return http.get('/web/problem/list', { ...params });
}
// 常见问题列别
export function getFaqType() {
  return http.get('/web/problem/type/typeList');
}
// 常见问题热门标签
export function getFaqTags() {
  return http.get('/web/hot/list');
}
// 首页注册
export function Register(data: { phone: number; password: string; areaCode: string }) {
  return http.post('/registerNew', data);
}
// 落地页链接
export function getLandingPage() {
  return http.get('/part/activity/landing-page-link');
}

// 公司公告
export function getNoticeList(params: {
  pageSize?: number;
  pageNum?: number;
  title?: string;
  code?: string;
}) {
  return http.get('/web/announcement/list', { ...params });
}
// 公司公告
export function getNoticeType() {
  return http.get('/web/announcement/type/list');
}

// 关于页面留言表单
export function submitLeaveMessage(data: {
  name: string;
  phone: string;
  email: string;
  issue: string;
}) {
  return http.post('/web/issue/add', data);
}

// 公司公告
export function getNoticeDetails(id: number) {
  return http.get(`/web/announcement/info?id=${id}`);
}

// 新闻详情
export function getNewsDetailsNew(id: number) {
  return http.get(`/official/website/news/web/group/${id}`);
}
// 新闻详情
export function getNewsTags() {
  return http.get('/official/website/news/web/category');
}
// 获取10个热文
export function getHotDetail(params?: { pageSize: number }) {
  return http.get('/web/investment/hot/list', { ...params });
}

// 视频公告
export function getBroadcastApi(params: { pageSize?: number; pageNum?: number; typeId?: number }) {
  return http.get('/web/video/list', { ...params });
}
// 视频首页
export function getVideoApi(perTypeSize = 8) {
  return http.get(`/web/video/home?perTypeSize=${perTypeSize}`);
}
// 视频分类
export function getBroadcastType() {
  return http.get('/web/video/type/list');
}
// 视频分类
export function getVideoDetail(id: number) {
  return http.get(`/web/video/info?id=${id}`);
}
// 市场快讯分页
export function getMarkerNews(
  params: { pageNum?: number; pageSize?: number },
  data?: { title?: string; typeId?: number | string; id?: number }
) {
  return http.post(
    `/web/advisoryoropinion/list?pageSize=${params.pageSize}&pageNum=${params.pageNum}`,
    data
  );
}
// 市场快讯新闻分页
export function getMarkerTopic() {
  return http.get('/web/investment/newList');
}
// 市场快讯新闻分页
export function getMarkerText(id: number) {
  return http.get(`/web/exclusive/information/info?id=${id}`);
}
// 市场快讯新闻分页
export function getMarkerViewpoint(id: number) {
  return http.get(`/web/information/info?id=${id}`);
}
// 趣味排行
export function getFunRanking(params: { activityId?: number; limit: number }) {
  return http.get('/web/guess/rank', { ...params });
}

export function getNonFarmPayrollDataAndImpact(data: any) {
  return http.post('/web/calendar/getNonFarmPayrollDataAndImpact', data);
}

export function getNonFormCalendar(params: any) {
  return http.get('/web/calendar/list', { ...params });
}

export function getNonFormRanking(params: { code: string }) {
  return http.get('/web/investment/listData', { ...params });
}
export function getNonFormSpecial(params: { code: string }) {
  return http.get('/web/special/six/list', { ...params });
}
export function countdownList(params: { type: number }) {
  return http.get('/web/countdown/list', { ...params });
}

// 报告
export function getReportNonForm(params: { code: string; pageSize: number; pageNum: number }) {
  return http.get('/web/special/list', { ...params });
}
export function getReportDetails(id: number) {
  return http.get(`/web/special/info?id=${id}`);
}

/**
 * @description 美联储议息 - 利息决议的变化及其影响
 */
export function recentTrendChart() {
  return http.get('/web/recent/trend/chart');
}
/**
 * @description 美联储议息 - 利息决议的变化及其影响
 */
export function recentListData() {
  return http.get('/web/recent/list');
}
/**
 * @description 加息概率查询
 */
export function irhpc() {
  return http.get('/web/Interest-rate-hike-probability/chart');
}
/**
 * @description 美联储议息 - 官员列表
 */
export function officialListData() {
  return http.post('/web/official/list');
}
// 获取是否需要验证码
export function getIsCodeApi() {
  return http.get('/part/user/register/options');
}
// 发送验证码
export function sendCodeApi(params: { areaCode: string; captchaVerifyParam: string; phone: string }) {
  const data = { ...params, type: 1 };
  return http.post('/web/sendSmsCode', data);
}
export function sendEmailApi(params: { email: string; captchaVerifyParam: string }) {
  const data = { ...params, type: 1 };
  return http.post('/web/sendEmailCode', data);
}
interface phone {
  phone: string;
  password: string;
  code: string;
  areaCode: string;
  invitationCode?: string;
}
// 验证码注册
export function codeRegisterApi(params: phone) {
  return http.post('/web/registerByPhone', params);
}
interface email {
  email: string;
  password: string;
  code: string;
  invitationCode?: string;
}
// 邮箱注册
export function codeEmailApi(params: email) {
  return http.post('/web/registerByEmail', params);
}
/**
 * @description 邀友计算
 */

export function calculateRewardApi(params: { inviteCount: number; tradeLots: number }) {
  return http.post(
    `/part/invitation/calc?inviteCount=${params.inviteCount}&tradeLots=${params.tradeLots}`
  );
}
export function getAgreement(code) {
  return http.get('/web/agreement/template/code', { code });
}
export function getAnalyzeList(params: { pageSize?: number | string; pageNum?: number | string }) {
  return http.get('/global/analyst/web', { ...params });
}
export function getAnalyzeName() {
  return http.get('/global/analyst/web/expert');
}
export function getAnalyzeDetail(id: number | string) {
  return http.get(`/global/analyst/web/${id}`);
}
// 首页交易榜分类
export function getHomeTags() {
  return http.get('/web/market/instruments/sectors');
}
// 首页交易榜分类
export function getHomeTable(params: { sectorId?: number | string; pageNum: number; pageSize: number; keyword?: string }) {
  return http.get('/web/market/instruments', { ...params });
}
// macro学堂
export function getMacroList() {
  return http.get('/web/investment/home');
}
// 手机区号
export function getAreaList() {
  return http.get('/web/findAreaCodeList');
}
