# 白子跃个人作品集

基于 React + Vite 搭建的视频剪辑师个人作品集基础版本。整体为暗色、克制的编辑式视觉风格，PC 端版心约 1700px，同时具备基础移动端适配。

全站背景采用本地实现的 Grain Mass 粒子丝带效果，底部联系区域叠加 Horizon Bloom 日出星球效果。

## 本地运行

```bash
npm install
npm run dev
```

打开终端提示的本地地址，默认是 `http://localhost:5173`。

生产构建与预览：

```bash
npm run build
npm run preview
```

## 在线部署

- 正式访问地址：<https://bai-ziyue-portfolio.pages.dev/>
- GitHub 仓库：<https://github.com/White-502/bai-ziyue-portfolio>
- 托管平台：Cloudflare Pages
- `main` 分支收到新提交后自动构建并发布

## 页面模块

1. 全屏首页 Hero：咖啡品牌片完整视频、大标题、导航与联系按钮
2. 个人经历：左侧欢迎标题与个人介绍、右侧单张职业照排版、项目数据与工作轨迹
3. 精选项目：12 支完整原时长视频作品，支持分类筛选、悬停预览与弹窗播放
4. 影像与静帧：产品静物与视频静帧画廊，支持大图灯箱
5. 个人优势：4 张能力卡片与工具工作流
6. 联系方式：Horizon Bloom 日出星球动态背景、满屏收尾页与精简联系信息卡

## 修改内容

- 文案、项目资料、统计数字：`src/data/site.js`
- 页面组件：`src/components/`
- 全局样式：`src/styles.css`
- 图片素材：`public/assets/images/`
- 视频素材：`public/assets/videos/`

## 素材说明

- 个人经历照片使用新提供的原始人物照，保留原始背景与色彩。
- 联系卡展示姓名、地点、工作项目、电话与微信号；电话支持一键拨号，微信号支持复制。
- 视频网页版本仅做分辨率与码率压缩，保留原始完整时长；原始素材未被修改。
- 底部 Horizon Bloom 为依据组件描述实现的本地版本，无 React Bits Pro 注册表与许可证依赖。
- 全站 Grain Mass 为依据组件描述实现的 Canvas 粒子丝带背景，无 React Bits Pro 注册表与许可证依赖。
