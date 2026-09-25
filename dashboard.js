/**
 * Waline 自定义后台入口
 * 1) 隐藏后台登录页 twitter / facebook 登录图标（window.oauthServices 只留 github/weibo/qq）
 * 2) 左上角品牌：使用自定义 Logo（内联 base64，评论气泡 透明图标）+ 文字“爱玩win11的me login”
 *
 * 放置位置：Waline 服务端项目根目录（与 index.cjs 同级）
 * 生效方式：配合 vercel.json 把 /ui 与 /ui/(.*) 重写到本文件后重新部署（Redeploy）
 */

const BRAND_LOGO = "data:image/png;base64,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";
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
// 左上角品牌定制：自定义 Logo（背景图）+ 改文字
(function () {
  var LOGO = window.__brandLogo;
  var TEXT = window.__brandText;
  function applyBrand() {
    var t = document.querySelector('.waline-brand-copy strong');
    if (t && t.textContent !== TEXT) t.textContent = TEXT;
    var m = document.querySelector('.waline-brand-mark');
    if (m) {
      if (m.style.display === 'none') m.style.display = '';
      if (!m.style.backgroundImage || m.style.backgroundImage.indexOf('data:image') === -1) {
        m.style.backgroundImage = 'url("' + LOGO + '")';
        m.style.backgroundSize = 'contain';
        m.style.backgroundRepeat = 'no-repeat';
        m.style.backgroundPosition = 'center';
      }
    }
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
