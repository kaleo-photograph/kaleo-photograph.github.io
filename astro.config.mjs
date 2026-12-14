import { defineConfig } from 'astro/config';

// 部署到 GitHub Pages 时：
// - 用户名仓库 (username.github.io)：site 填 https://username.github.io，base 保持 '/'
// - 项目仓库 (username.github.io/repo)：site 填 https://username.github.io/repo，base 填 '/repo'
// 本地预览不受影响。
export default defineConfig({
  site: 'https://kaleo-photograph.github.io',
  base: '/',
  output: 'static',
});
