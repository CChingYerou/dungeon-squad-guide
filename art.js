/* Original Dungeon Squad artwork © GameCoaster. Source files are indexed on
   the Dungeon Squad community wiki. The four static corrupted portraits use
   the first frame of their original, unmodified animated portrait. */
(() => {
  const wiki = 'https://dungeonsquad.miraheze.org/wiki/';
  const monsters = [
    ['cerberus', 'Mon_001.png', 'Cerberus_idle.gif'],
    ['titan', 'Mon_002.png', 'Titan_idle.gif'],
    ['kraken', 'Mon_003.png', 'Kraken_idle.gif'],
    ['jormungand', 'Mon_004.png', 'Jormungand_idle.gif'],
    ['medusa', 'Mon_005.png', 'Medusa_idle.gif'],
    ['stheno', 'Mon_006.png', 'Stheno_idle.gif'],
    ['chimera', 'Mon_007.png', 'Chimera_idle.gif'],
    ['diablo', 'Mon_008.png', 'Diablo_idle.gif'],
    ['dark-pegasus', 'Mon_009.png', 'Dark_Pegasus_idle.gif'],
    ['hellhound', 'Mon_010.png', 'HellHound_idle.gif'],
    ['baphomet', 'Mon_011.png', 'Baphomet_idle.gif'],
    ['ninetailed', 'Mon_012.png', 'Gumiho_idle.gif'],
    ['beholder', 'Mon_013.png', 'Beholder_idle.gif']
  ];
  const corrupted = [
    ['abundance', 'Corrupt_0301_BigIco.gif'],
    ['joy', 'Corrupt_1301_BigIco.gif'],
    ['peace', 'Corrupt_2301_BigIco.gif'],
    ['brave', 'Corrupt_3301_BigIco.gif']
  ];
  const artwork = {};
  const sprites = {};
  const credits = {};
  for (const [id, portraitFile, spriteFile] of monsters) {
    artwork[id] = 'portrait-' + id + '.png';
    sprites[id] = 'sprite-' + id + '.gif';
    credits[id] = { portrait: wiki + 'File:' + portraitFile, animation: wiki + 'File:' + spriteFile };
  }
  for (const [id, gif] of corrupted) {
    artwork[id] = 'portrait-' + id + '.png';
    sprites[id] = 'portrait-' + id + '.gif';
    credits[id] = { portrait: wiki + 'File:' + gif, animation: wiki + 'File:' + gif };
  }
  window.DS_ART = artwork;
  window.DS_SPRITES = sprites;
  window.DS_ART_CREDITS = credits;
  window.DS_ART_SOURCES = [
    { name: 'Miraheze · 魔物原版头像与待机动画', url: wiki + 'Monsters' },
    { name: 'Miraheze · 堕落使徒原版动画', url: wiki + 'Corrupted_Acolytes' }
  ];
})();
