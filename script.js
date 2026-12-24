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

// 记忆手帐：六段文字摘自《记忆的形状》2019 年初稿
var memories = [
  {
    title: '门口的核桃树',
    text: '我记得我家门口有一颗超级大的核桃树，我记得有一次我爸爬到树上去摘核桃。我爸那时候很能干，人称「张大胆」，顾名思义就是干啥都可以。'
  },
  {
    title: '泥地上的弹珠',
    text: '比赛开始时，大家各显神通，蹲着、趴着、站着，姿势可是各有不同呢！弹珠大赛的场地通常都会选择在泥地上，泥地最好还要有起伏高度，这样才能增加游戏的困难度。'
  },
  {
    title: '开关打开的那一瞬',
    text: '我妈为了鼓励我喝中药，给我买「奥迪双钻」作为奖励。我已经记不清四驱车是怎么组装的了，只记得打开开关的那一瞬间，马达在手中震动的感觉，仿佛世界就在我脚下。'
  },
  {
    title: '小时候的过年',
    text: '小时候最盼望过年了，因为只有过年才能吃得上饺子，还有新衣服穿，给长辈们磕头还有红包拿。街坊邻居都挤在一团，观看春节联欢晚会，一家人在一起的感觉还是很好的。'
  },
  {
    title: '住院部可以看见海',
    text: '每次住院都是一周起步，不过住院部可以看见海，还挺不错的。红霉素吊瓶一打就是三个小时，大部分时间都是姨姥陪着我。'
  },
  {
    title: '把记忆写下来',
    text: '我想尽可能的把我能记忆起来的事情写出来吧。这样我可以选择性的遗忘不好的回忆，当然也可以享受美好的青春了。先写一个初稿，以后再改吧，只要有加速度就会快起来的。'
  }
];
var journalEl = document.getElementById('journal');
var journalPage = document.getElementById('journalPage');
var journalIndex = document.getElementById('journalIndex');
var journalTitle = document.getElementById('journalTitle');
var journalText = document.getElementById('journalText');
var journalDots = document.getElementById('journalDots');
var currentMemory = 0;

function showMemory(i, immediate) {
  currentMemory = (i + memories.length) % memories.length;
  var apply = function () {
    var n = String(currentMemory + 1).padStart(2, '0');
    journalIndex.textContent = n + ' / ' + String(memories.length).padStart(2, '0');
    journalTitle.textContent = memories[currentMemory].title;
    journalText.textContent = memories[currentMemory].text;
    journalPage.classList.remove('is-turning');
  };
  if (immediate) {
    apply();
  } else {
    journalPage.classList.add('is-turning');
    setTimeout(apply, 160);
  }
  Array.prototype.forEach.call(journalDots.children, function (dot, idx) {
    dot.setAttribute('aria-selected', String(idx === currentMemory));
  });
}

memories.forEach(function (m, idx) {
  var dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'journal-dot';
  dot.setAttribute('role', 'tab');
  dot.setAttribute('aria-label', '第 ' + (idx + 1) + ' 页：' + m.title);
  dot.setAttribute('aria-selected', String(idx === 0));
  dot.addEventListener('click', function () { showMemory(idx); });
  journalDots.appendChild(dot);
});
document.getElementById('journalPrev').addEventListener('click', function () { showMemory(currentMemory - 1); });
document.getElementById('journalNext').addEventListener('click', function () { showMemory(currentMemory + 1); });
document.addEventListener('keydown', function (e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  var rect = journalEl.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;
  showMemory(currentMemory + (e.key === 'ArrowRight' ? 1 : -1));
});
var touchStartX = null;
journalEl.addEventListener('touchstart', function (e) {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
journalEl.addEventListener('touchend', function (e) {
  if (touchStartX === null) return;
  var dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) showMemory(currentMemory + (dx < 0 ? 1 : -1));
  touchStartX = null;
}, { passive: true });
showMemory(0, true);
