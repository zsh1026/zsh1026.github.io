// 主题切换
var themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function () {
  var root = document.documentElement;
  var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('site-theme', next);
});

// 移动端菜单
var menuToggle = document.getElementById('menuToggle');
var siteNav = document.getElementById('siteNav');
menuToggle.addEventListener('click', function () {
  var open = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
siteNav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 复制邮箱
var copyBtn = document.getElementById('copyEmail');
var feedback = document.getElementById('copyFeedback');
var email = document.getElementById('emailLink').textContent.trim();
copyBtn.addEventListener('click', function () {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(showCopied, showFallback);
  } else {
    showFallback();
  }
});
function showCopied() {
  feedback.textContent = '已复制到剪贴板';
  setTimeout(function () { feedback.textContent = ''; }, 2500);
}
function showFallback() {
  feedback.textContent = '请手动复制：' + email;
}

// 滚动显现
var items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach(function (item) { observer.observe(item); });
} else {
  items.forEach(function (item) { item.classList.add('is-visible'); });
}

// 年份
document.getElementById('year').textContent = new Date().getFullYear();
