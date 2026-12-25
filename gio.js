// Không khí theo giờ thật trên máy: trời, nắng, đèn, tiếng chim hay tiếng dế, và giờ đọc bằng tiếng Trung.
{
const S1 = '零一二三四五六七八九十'.split(''), P1 = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ', 'shí'];
const so = n => n <= 10 ? [S1[n], P1[n]] : [(n < 20 ? '' : S1[Math.floor(n / 10)]) + '十' + (n % 10 ? S1[n % 10] : ''), (n < 20 ? '' : P1[Math.floor(n / 10)]) + 'shí' + (n % 10 ? ' ' + P1[n % 10] : '')];
// [từ giờ, tên, cảnh 3D, lời chào]
const CHAO = { sang: ['早上好', 'Zǎoshang hǎo', 'Chào buổi sáng'], trua: ['中午好', 'Zhōngwǔ hǎo', 'Chào buổi trưa'], chieu: ['下午好', 'Xiàwǔ hǎo', 'Chào buổi chiều'], toi: ['晚上好', 'Wǎnshang hǎo', 'Chào buổi tối'] };
const BUOI = [[0, 'khuya', 6, 'toi'], [5, 'rang', 8, 'sang'], [6.5, 'sang', 0, 'sang'], [10, 'sang', 1, 'sang'], [11, 'trua', 2, 'trua'], [14, 'chieu', 3, 'chieu'], [16, 'xe', 4, 'chieu'], [17.5, 'hoang', 5, 'chieu'], [18.75, 'toi', 6, 'toi'], [22.5, 'khuya', 6, 'toi']];
window.gio = () => {
  const d = new Date(), h = d.getHours(), m = d.getMinutes(), t = h + m / 60, b = BUOI.filter(x => x[0] <= t).pop(), dem = t < 5 || t >= 18.75;
  const g = h < 5 || h >= 18 ? ['晚上', 'wǎnshang'] : h < 8 ? ['早上', 'zǎoshang'] : h < 12 ? ['上午', 'shàngwǔ'] : h < 13 ? ['中午', 'zhōngwǔ'] : ['下午', 'xiàwǔ'], q = h % 12 || 12, a = q === 2 ? ['两', 'liǎng'] : so(q), p = !m ? ['', ''] : m === 30 ? ['半', ' bàn'] : [(m < 10 ? '零' : '') + so(m)[0] + '分', (m < 10 ? ' líng' : '') + ' ' + so(m)[1] + ' fēn'];
  return { t, buoi: b[1], pha: b[2], dem, chao: CHAO[b[3]], so: h + ':' + String(m).padStart(2, '0'), zh: g[0] + a[0] + '点' + p[0], py: g[1] + ' ' + a[1] + ' diǎn' + p[1] };
};
// mặt trời đi từ trái sang phải 5 giờ tới 18 giờ 45, trăng đi phần còn lại
window.gioTroi = () => { const g = gio(), B = document.body, k = g.dem ? ((g.t + 24 - 18.75) % 24) / 10.25 : (g.t - 5) / 13.75; B.dataset.gio = g.buoi; B.classList.toggle('dem', g.dem); B.style.setProperty('--sx', (6 + k * 82).toFixed(1) + '%'); B.style.setProperty('--sy', (44 - Math.sin(k * Math.PI) * 32).toFixed(1) + '%'); return g };
gioTroi(); setInterval(gioTroi, 20000); document.addEventListener('visibilitychange', () => document.hidden || gioTroi());
}
