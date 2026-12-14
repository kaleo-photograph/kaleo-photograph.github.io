# 个人网站：动态 + 作品集

一个可以日常编辑的个人网站。首页是推文式的动态时间线，另有作品集页面。内容通过网页后台编辑，自动提交到 GitHub 仓库并重新发布网站。

技术栈：**Astro 5 + Decap CMS + GitHub Pages**

---

## 一、本地预览

需要 Node.js 18+（推荐 20 或 22）。

```bash
npm install
npm run dev
```

打开终端里显示的地址（通常是 http://localhost:4321）。

构建静态文件：

```bash
npm run build
```

产物在 `dist/` 目录。

---

## 二、部署到 GitHub Pages

### 第 1 步：创建仓库

在 GitHub 新建一个仓库。两种命名方式：

- **用户名仓库**：`your-username.github.io` → 网站地址 `https://your-username.github.io`
- **项目仓库**：任意名字（如 `portfolio`）→ 网站地址 `https://your-username.github.io/portfolio`

把本项目所有文件（包括隐藏的 `.github` 目录）推到仓库的 `main` 分支。

### 第 2 步：改三处占位符

1. `astro.config.mjs`
   - 用户名仓库：`site: 'https://your-username.github.io'`，`base: '/'`
   - 项目仓库：`site: 'https://your-username.github.io/portfolio'`，`base: '/portfolio'`

2. `src/layouts/BaseLayout.astro` — 把「你的名字」改成你的名字。

3. `src/pages/about/index.astro` — 填写自我介绍和联系方式。

4. `public/admin/config.yml` — 把 `repo` 改成 `你的用户名/仓库名`。

### 第 3 步：开启 Pages

仓库 → **Settings** → **Pages** → Build and deployment：

- Source 选 **GitHub Actions**

推送代码后，`.github/workflows/deploy.yml` 会自动构建并发布。在 Actions 页签可以看到进度。

### 第 4 步：配置内容管理后台（只需一次）

网站发布后，访问 `https://你的网站/admin/` 需要 GitHub 授权。创建 OAuth App：

1. 打开 https://github.com/settings/developers → **OAuth Apps** → **New OAuth App**
2. 填写：
   - **Application name**：随便填，如 `My Portfolio CMS`
   - **Homepage URL**：`https://your-username.github.io/`（项目仓库则加 `/portfolio`）
   - **Authorization callback URL**：`https://your-username.github.io/admin/`（项目仓库则加 `/portfolio/admin/`）
3. 注册后复制 **Client ID**
4. 把它填进 `public/admin/config.yml` 的 `app_id` 字段，替换 `YOUR_OAUTH_CLIENT_ID`
5. 提交并推送，等网站重新发布

现在访问 `https://你的网站/admin/`，用 GitHub 登录，就能看到后台了。

---

## 三、日常使用

打开 `https://你的网站/admin/`，登录后：

- **发一条动态**：左侧「动态」→ New 动态 → 写正文（标题可留空）→ 选标签 → Publish。几秒后网站自动更新。
- **加一个作品**：左侧「作品」→ New 作品 → 填标题、简介、链接、标签 → 写正文 → Publish。
- **暂存草稿**：把「草稿」勾上，内容不会出现在网站上，改好后再取消勾选发布。

每次发布，Decap CMS 会在仓库里创建一个 Markdown 文件 → 触发 GitHub Actions → 网站自动重新构建。**你不需要碰命令行。**

---

## 四、内容放在哪里

| 类型 | 目录 | 说明 |
|---|---|---|
| 动态（推文） | `src/content/notes/` | 每条一个 .md 文件 |
| 作品 | `src/content/projects/` | 每个作品一个 .md 文件 |
| 上传的图片 | `public/images/` | 后台上传的图片放这里 |

也可以直接在编辑器里写 Markdown 文件，格式示例见已有的几个 `.md` 文件。

---

## 五、修改设计

- `src/styles/global.css` — 颜色、字体、间距、卡片样式
- `src/layouts/BaseLayout.astro` — 顶部导航、页脚
- `src/pages/index.astro` — 首页结构
- `src/content.config.ts` — 内容字段定义（改字段时记得同步改 `public/admin/config.yml` 的 fields）

配色变量集中在 `global.css` 开头的 `:root`，改 `--accent` 就能换主色调。

---

## 六、常见问题

**后台打不开 / 登录失败**：检查 `config.yml` 里的 `repo` 和 `app_id` 是否正确；callback URL 必须与后台地址完全一致（含结尾斜杠）。

**发布后网站没变化**：GitHub Actions 构建需要几十秒，到 Actions 页签看是否成功。

**图片不显示**：项目仓库部署时，`config.yml` 的 `public_folder` 需要改成 `/仓库名/images`。

**想绑定自己的域名**：在仓库根目录新建 `CNAME` 文件写入域名，再到域名商做 CNAME 解析指向 `your-username.github.io`，最后在 Pages 设置里勾选 Enforce HTTPS。
