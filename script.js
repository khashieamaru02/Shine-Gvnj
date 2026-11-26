const advice = [
  ["Ээжийгээ сайн хайрлаж, гамнаарай","Төрсний дараах үе ээжийн биед амаргүй байдаг. Гэрийн ажил, хүүхэд асрах ажлаа хуваалцаж, ээжид амрах боломж гаргаж өгөөрэй."],
  ["Хоол ундаа сайн идэж, шингэнээ нөхөөрэй","Ээжийн бие тэнхрэхэд шим тэжээлтэй хоол, хангалттай шингэн, амралт чухал. Хоолыг нь бэлдэж өгвөл бүр сайхан."],
  ["Бие биедээ зөөлөн хандаарай","Нойр дутуу, ядарсан үед үл ойлголцол гарч болно. Уурлахаасаа өмнө тайвширч, нэг нэгнээ сонсож байгаарай."],
  ["Хүүхдээ асрах ажлыг хамтдаа хуваалцаарай","Живх солих, усанд оруулах, тайвшруулах, шөнө ээлжлэх гээд аавын оролцоо ээжид маш том дэм болно."],
  ["Ээжийн сэтгэл санааг анзаараарай","Ээжийгээ зүгээр үү гэж асууж, ярилцах цаг гаргаарай. Сэтгэл санаа удаан хугацаанд хүнд байвал мэргэжлийн тусламж авахад нь дэмжээрэй."],
  ["Хүүхдээ дулаан, аюулгүй байлгаарай","Хэт халууцуулахгүй, өрөөний орчныг тохируулж, нярайг унтуулахдаа нуруугаар нь, тэгш хатуу гадаргуу дээр, сул эд зүйлгүй орчинд унтуулаарай."],
  ["Эмчийн үзлэг, вакциныг бүү алгасаарай","Нярайн хяналт, вакцин, хооллолтын талаар эмчийн зөвлөгөөг дагаж, санаа зовоосон шинж илэрвэл цаг алдалгүй эмчид хандаарай."],
  ["Ээжид өөртөө цаг гаргахад нь туслаарай","Шүршүүрт орох, тайван хооллох, жаахан унтах зэрэг энгийн зүйл ч их хэрэгтэй. Та хүүхдээ харж, ээжид амрах хугацаа өгөөрэй."],
  ["Жижигхэн мөчүүдээ хадгалаарай","Анхны инээмсэглэл, жижигхэн гар, гэр бүлийн анхны зураг гээд өдөр бүрийн дурсамжаа зураг, тэмдэглэлээр хадгалаарай."],
  ["Та хоёр нэг баг гэдгээ санаарай","Төгс аав, ээж байх албагүй. Хайртай, анхааралтай, хамтдаа суралцдаг байхад хангалттай. Бие биедээ баярлалаа гэж хэлж байгаарай."]
];
const grid = document.getElementById('adviceGrid');
advice.forEach(([title, detail], i) => {
  const card = document.createElement('button');
  card.className = 'advice-card';
  card.type = 'button';
  card.setAttribute('aria-expanded', 'false');
  card.innerHTML = `<span class="advice-num">${String(i+1).padStart(2,'0')}</span><span><span class="advice-title">${title}</span><span class="advice-detail">${detail}</span></span><span class="advice-plus">＋</span>`;
  card.addEventListener('click', () => {
    const isOpen = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(isOpen));
  });
  grid.appendChild(card);
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰';
}));
const topButton = document.querySelector('.to-top');
window.addEventListener('scroll', () => topButton.classList.toggle('show', window.scrollY > 500));
topButton.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
