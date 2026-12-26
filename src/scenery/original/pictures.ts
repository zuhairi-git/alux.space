// Made by scripts/scenery/export.mjs. Don't edit it: run the script again.
import type { PictureSet } from '@/design-system/space/sheets';

export const pictures: PictureSet = {
  folder: 'original',
  version: '6c711b1e',
  edge: { day: '#dad0c2', night: '#102226' },
  files: {
    sky: { both: { wide: { place: [-480, -960, 2560, 1580], widths: [1024] }, phone: { place: [467, -960, 1242, 1580], widths: [496] } }, depth: { z: 60, at: 2.3 } },
    sea: { both: { wide: { place: [-480, 540, 2560, 230], widths: [2560] }, phone: { place: [437, 540, 1302, 230], widths: [912] } }, depth: { z: 26, at: 2.3 } },
    island: { both: { wide: { place: [380, 190, 1560, 440], widths: [1560, 2028] }, phone: { place: [420, 190, 1336, 440], widths: [936] } }, depth: { z: 20, at: 2.3 } },
    beam: { day: { wide: { place: [1058, 100, 300, 300], widths: [300] } }, night: { wide: { place: [-480, -80, 2560, 660], widths: [1280] }, phone: { place: [419, -80, 1338, 660], widths: [669] } }, depth: { z: 19.9, at: 2.3, detail: true }, life: 'swell' },
    mist: { both: { wide: { place: [-480, 520, 2560, 130], widths: [1280] } }, depth: { z: 14, at: 2.3, detail: true }, life: 'drift' },
    shore: { both: { wide: { place: [-480, 180, 2560, 1300], widths: [2560] }, phone: { place: [275, 180, 1626, 1300], widths: [1138] } }, depth: { z: 8, at: 2.3 } },
    figure: { both: { wide: { place: [1002, 507, 80, 110], widths: [160] }, phone: { place: [1002, 507, 80, 110], widths: [128] } }, depth: { z: 7.99, at: 2.3 } },
    'figure-light': { day: { wide: { place: [1013, 536, 90, 90], widths: [90, 122] }, phone: { place: [1013, 536, 90, 90], widths: [62] } }, night: { wide: { place: [994, 517, 128, 128], widths: [128, 172] }, phone: { place: [994, 517, 128, 128], widths: [90] } }, depth: { z: 7.98, at: 2.3 }, life: 'pulse' },
    wall: { day: { wide: { place: [-1760, -460, 3480, 1760], widths: [2784] }, phone: { place: [-200, -460, 1200, 1760], widths: [780] } }, night: { wide: { place: [-1760, -460, 3480, 1760], widths: [2784] }, phone: { place: [-90, -1320, 980, 2110], widths: [638] } }, door: true },
    spill: { day: { wide: { place: [-1000, 420, 2100, 880], widths: [630] }, phone: { place: [-200, 420, 1200, 880], widths: [360] } }, night: { wide: { place: [-1000, 420, 2100, 880], widths: [630] }, phone: { place: [-90, 420, 980, 370], widths: [294] } }, door: true },
    reveal: { both: { wide: { place: [-250, -260, 1300, 1320], widths: [1040] }, phone: { place: [-200, -260, 1200, 1320], widths: [780] } }, door: true },
    leaf: { both: { wide: { place: [440, 60, 260, 780], widths: [208, 250] }, phone: { place: [440, 60, 260, 780], widths: [170] } }, door: true },
    room: { both: { wide: { place: [0, 0, 1600, 1000], widths: [1280] }, phone: { place: [0, 0, 1600, 1000], widths: [1120] } } },
    mark: { day: { wide: { place: [-93, -488, 186, 500], widths: [280, 558] }, phone: { place: [-93, -488, 186, 500], widths: [372] } }, night: { wide: { place: [-143, -524, 286, 536], widths: [430, 858] }, phone: { place: [-143, -524, 286, 536], widths: [572] } } },
    'mark-light': { day: { wide: { place: [-93, -488, 186, 500], widths: [46] }, phone: { place: [-93, -488, 186, 500], widths: [46] } }, night: { wide: { place: [-143, -524, 286, 536], widths: [72] }, phone: { place: [-143, -524, 286, 536], widths: [72] } }, life: 'pulse' },
    rest: { both: { wide: { place: [0, -40, 1600, 1000], widths: [224, 640, 1280] }, phone: { place: [560, -760, 760, 1640], widths: [152, 608] } } },
    end: { both: { wide: { place: [0, 0, 1600, 1100], widths: [1600] }, phone: { place: [857, 0, 462, 1100], widths: [370] } } },
    'end-light': { both: { wide: { place: [0, 0, 1600, 1100], widths: [400] }, phone: { place: [857, 0, 462, 1100], widths: [116] } }, life: 'pulse' },
  },
};
