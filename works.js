/* =========================================================
   📌 家长看这里：作品清单
   - 每幅作品一行，改 title 就是改名字（现在除了 8/26 那幅，
     其余都是暂定名，等你确定后直接改 title 即可）
   - date 格式：2026-09-02（会自动显示成「9月2日」，并按时间倒序排列）
   - cat  可选：水粉画 / 油画棒 / 水墨 / 手工创作
   - img  图片放在 images 文件夹里，写文件名即可
   - 添加新作品：复制一行改掉内容就行
   ========================================================= */
const WORKS = [
  { title:'企鹅的冰川之旅', date:'2026-08-26', cat:'水粉画',   img:'images/art01.jpg' },
  { title:'红草莓',         date:'2026-09-02', cat:'水粉画',   img:'images/art02.jpg' },
  { title:'黏土小花园',     date:'2026-09-09', cat:'手工创作', img:'images/art03.jpg' },
  { title:'小狮子',         date:'2026-09-16', cat:'油画棒',   img:'images/art04.jpg' },
  { title:'荷塘',           date:'2026-09-23', cat:'水墨',     img:'images/art05.jpg' },
  { title:'海上日落',       date:'2026-10-07', cat:'水粉画',   img:'images/art06.jpg' },
  { title:'山间小屋',       date:'2026-10-14', cat:'水墨',     img:'images/art07.jpg' },
  { title:'大花朵',         date:'2026-10-21', cat:'手工创作', img:'images/art09.jpg' },
  { title:'生气的我',       date:'2026-10-28', cat:'油画棒',   img:'images/art10.jpg' },
  { title:'小兔子的花园',   date:'2026-11-04', cat:'手工创作', img:'images/art11.webp' },
  { title:'喜欢--身体的一部分', date:'2026-11-11', cat:'手工创作', img:'images/nov-body.webp' },
  { title:'好奇--彩虹小镇', date:'2026-11-18', cat:'绘画', img:'images/nov-rainbow.webp', classroom:true },
  { title:'漂亮的鸡冠花', date:'2026-11-25', cat:'绘画', img:'images/nov-celosia.webp' },
  { title:'梅花朵朵开', date:'2026-12-02', cat:'绘画', img:'images/plum-20261202.jpg' },
  { title:'会跳舞的青蛙', date:'2026-12-09', cat:'绘画', img:'images/frog-20261209.webp' },
];

