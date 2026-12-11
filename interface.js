window.DS_ICONS = {
  squad: 'icon-squad.png',
  route: 'icon-route.png',
  profile: 'icon-crystal.png',
  book: 'icon-book.png',
  gear: 'icon-gear.png',
  skill: 'icon-skill.png',
  layers: 'icon-squad.png'
};
window.DS_ART_SOURCES = [
  ...(window.DS_ART_SOURCES || []),
  { name: '英文 Wiki · 游戏菜单图标', url: 'https://dungeonsquad.miraheze.org/wiki/Main_Page' },
  { name: '英文 Wiki · 基础物品图标', url: 'https://dungeonsquad.miraheze.org/wiki/Equipment' },
  { name: 'GameCoaster · 商店图标', url: 'https://apps.apple.com/us/app/dungeonsquad/id1642733080' }
];

const helpDialog = document.getElementById('help');
document.getElementById('open-help').addEventListener('click', () => helpDialog.showModal());
document.getElementById('close-help').addEventListener('click', () => helpDialog.close());
helpDialog.addEventListener('click', event => {
  if (event.target !== helpDialog) return;
  const bounds = helpDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) helpDialog.close();
});
