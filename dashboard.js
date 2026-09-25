/**
 * Waline 自定义后台入口
 * 1) 隐藏后台登录页 twitter / facebook 登录图标（window.oauthServices 只留 github/weibo/qq）
 * 2) 左上角品牌：隐藏 Logo 图标，仅显示文字“爱玩win11的me BLOG”
 *
 * 放置位置：Waline 服务端项目根目录（与 index.cjs 同级）
 * 生效方式：配合 vercel.json 把 /ui 与 /ui/(.*) 重写到本文件后重新部署（Redeploy）
 */

const BRAND_LOGO = '';
const BRAND_TEXT = '爱玩win11的me BLOG';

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
window.__brandLogo = ${JSON.stringify(BRAND_LOGO)};
window.__brandText = ${JSON.stringify(BRAND_TEXT)};
</script>
<script src="${process.env.WALINE_ADMIN_MODULE_ASSET_URL || '//unpkg.com/@waline/admin'}"></script>
<script>
// 左上角品牌定制：隐藏图标 + 改文字
(function () {
  var LOGO = window.__brandLogo;
  var TEXT = window.__brandText;
  function applyBrand() {
    var t = document.querySelector('.waline-brand-copy strong');
    if (t && t.textContent !== TEXT) t.textContent = TEXT;
    var m = document.querySelector('.waline-brand-mark');
    if (m && m.style.display !== 'none') m.style.display = 'none';
  }
  applyBrand();
  try {
    new MutationObserver(applyBrand).observe(document.body, {
      childList: true, subtree: true, characterData: true
    });
  } catch (e) {}
  window.addEventListener('load', applyBrand);
  setInterval(applyBrand, 1000);
})();
</script>
</body>
</html>`);

  return res.end();
};
