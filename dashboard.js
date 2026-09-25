/**
 * Waline 自定义后台入口（隐藏 twitter / facebook 登录图标）
 *
 * 原理（源码级）：
 *  - 后台登录页 packages/admin/src/pages/login/index.jsx 读取 window.oauthServices 决定展示哪些第三方图标
 *  - 标准 dashboard.js 注入的是 ctx.state.oauthServices（由 OAUTH_URL 拉取，默认含 twitter/facebook 等）
 *  - 这里改为只写你想要的方式 → twitter(蓝鸟)、facebook(F) 自然不再出现
 *
 * 放置位置：Waline 服务端项目根目录（Vercel 项目里与 index.js 同级）
 * 生效方式：配合 vercel.json 把 /ui/* 重写到本文件后重新部署（Redeploy）
 * 想再加回某个登录方式，往下面数组里补 { name: 'twitter' } 即可；
 * 支持的 name：github / weibo / qq / twitter / facebook / oidc
 */

module.exports = async (req, res) => {
  const host = req.headers.host || '';
  const serverURL =
    (process.env.SERVER_URL || 'https://' + host).replace(/\/+$/, '') + '/api/';

  res.setHeader('Content-Type', 'text/html');
  res.status(200).send(`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Waline Management System</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
</head>
<body>
<script>
window.SITE_URL = ${JSON.stringify(process.env.SITE_URL || '')};
window.SITE_NAME = ${JSON.stringify(process.env.SITE_NAME || '')};
window.recaptchaV3Key = ${JSON.stringify(process.env.RECAPTCHA_V3_KEY || null)};
window.turnstileKey = ${JSON.stringify(process.env.TURNSTILE_KEY || null)};
window.serverURL = ${JSON.stringify(serverURL)};

// 只保留这三个；twitter、facebook 不再渲染
window.oauthServices = [
  { name: 'github' },
  { name: 'weibo' },
  { name: 'qq' }
];
</script>
<script src="${process.env.WALINE_ADMIN_MODULE_ASSET_URL || '//unpkg.com/@waline/admin'}"></script>
</body>
</html>`);

  return res.end();
};
