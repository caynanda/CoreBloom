/**
 * Anatomically connected start and end poses for CoreBloom form figures.
 * Side view faces right. Front view faces the viewer.
 */

function side(overrides = {}) {
  return {
    view: 'side',
    facing: 1,
    head: [176, 36],
    neck: [172, 54],
    chest: [170, 72],
    shoulder: [172, 74],
    elbow: [176, 108],
    hand: [178, 140],
    hip: [166, 122],
    knee: [168, 164],
    ankle: [166, 200],
    heel: [154, 208],
    toe: [186, 208],
    fShoulder: [166, 76],
    fElbow: [168, 110],
    fHand: [170, 142],
    fHip: [160, 124],
    fKnee: [162, 166],
    fAnkle: [160, 201],
    fHeel: [148, 209],
    fToe: [178, 209],
    ...overrides,
  };
}

function front(overrides = {}) {
  return {
    view: 'front',
    head: [160, 40],
    neck: [160, 58],
    chest: [160, 84],
    hip: [160, 128],
    lShoulder: [136, 80],
    rShoulder: [184, 80],
    lElbow: [128, 114],
    rElbow: [192, 114],
    lHand: [126, 146],
    rHand: [194, 146],
    lHip: [144, 128],
    rHip: [176, 128],
    lKnee: [142, 166],
    rKnee: [178, 166],
    lAnkle: [140, 200],
    rAnkle: [180, 200],
    lHeel: [128, 208],
    lToe: [154, 208],
    rHeel: [166, 208],
    rToe: [194, 208],
    ...overrides,
  };
}

function lie(overrides = {}) {
  return {
    view: 'side',
    facing: -1,
    head: [58, 156],
    neck: [74, 162],
    chest: [92, 166],
    shoulder: [94, 168],
    elbow: [122, 172],
    hand: [148, 174],
    hip: [154, 170],
    knee: [204, 128],
    ankle: [194, 176],
    heel: [184, 184],
    toe: [214, 184],
    fShoulder: [96, 172],
    fElbow: [124, 176],
    fHand: [150, 177],
    fHip: [156, 173],
    fKnee: [206, 132],
    fAnkle: [196, 178],
    fHeel: [186, 185],
    fToe: [216, 185],
    ...overrides,
  };
}

const squatEnd = side({
  head: [168, 62],
  neck: [164, 80],
  chest: [160, 98],
  shoulder: [162, 100],
  elbow: [188, 112],
  hand: [210, 114],
  hip: [128, 142],
  knee: [168, 164],
  ankle: [170, 200],
  heel: [158, 208],
  toe: [190, 208],
  fShoulder: [156, 102],
  fElbow: [180, 114],
  fHand: [200, 116],
  fHip: [122, 144],
  fKnee: [162, 166],
  fAnkle: [164, 201],
  fHeel: [152, 209],
  fToe: [182, 209],
});

const chairSquatEnd = side({
  head: [124, 56],
  neck: [122, 74],
  chest: [120, 94],
  shoulder: [122, 96],
  elbow: [132, 122],
  hand: [140, 142],
  hip: [104, 138],
  knee: [148, 160],
  ankle: [152, 200],
  heel: [140, 208],
  toe: [172, 208],
  fShoulder: [116, 98],
  fElbow: [126, 124],
  fHand: [134, 144],
  fHip: [98, 140],
  fKnee: [142, 162],
  fAnkle: [146, 201],
  fHeel: [134, 209],
  fToe: [164, 209],
});

const lungeEnd = side({
  head: [168, 52],
  neck: [164, 70],
  chest: [162, 88],
  shoulder: [164, 90],
  elbow: [168, 122],
  hand: [170, 150],
  hip: [158, 136],
  knee: [190, 164],
  ankle: [190, 200],
  heel: [178, 208],
  toe: [210, 208],
  fShoulder: [158, 92],
  fElbow: [160, 124],
  fHand: [162, 152],
  fHip: [152, 138],
  fKnee: [124, 176],
  fAnkle: [108, 200],
  fHeel: [96, 208],
  fToe: [124, 208],
});

const hingeEnd = side({
  head: [214, 86],
  neck: [198, 96],
  chest: [180, 104],
  shoulder: [182, 106],
  elbow: [184, 140],
  hand: [186, 168],
  hip: [142, 124],
  knee: [164, 164],
  ankle: [166, 200],
  fShoulder: [176, 108],
  fElbow: [178, 142],
  fHand: [180, 170],
  fHip: [136, 126],
  fKnee: [158, 166],
  fAnkle: [160, 201],
});

export const POSE_FAMILIES = {
  stand: { props: [], start: side(), end: side({ elbow: [184, 98], hand: [196, 86] }) },
  breathing: { props: ['mat'], start: lie(), end: lie({ chest: [92, 160], shoulder: [94, 162] }) },
  'dead-bug': {
    props: ['mat'],
    start: lie({
      facing: -1,
      elbow: [94, 132], hand: [94, 104],
      knee: [154, 124], ankle: [196, 124], heel: [200, 128], toe: [218, 132],
      fElbow: [98, 136], fHand: [98, 108],
      fKnee: [158, 128], fAnkle: [200, 128], fHeel: [204, 132], fToe: [222, 136],
    }),
    end: lie({
      elbow: [72, 150], hand: [40, 140],
      knee: [198, 168], ankle: [236, 170], heel: [244, 166], toe: [258, 174],
      fElbow: [98, 136], fHand: [98, 108],
      fKnee: [158, 128], fAnkle: [200, 128], fHeel: [198, 122], fToe: [214, 136],
    }),
  },
  brace: { props: [], start: side(), end: side({ chest: [170, 70] }) },
  'cat-cow': {
    props: ['mat'],
    start: {
      view: 'quad',
      head: [64, 100], neck: [84, 112], chest: [114, 138], shoulder: [116, 140],
      elbow: [110, 160], hand: [106, 180],
      hip: [184, 116], knee: [192, 172], ankle: [214, 184],
      fKnee: [200, 174], fAnkle: [222, 186],
    },
    end: {
      view: 'quad',
      head: [80, 142], neck: [96, 132], chest: [120, 112], shoulder: [118, 116],
      elbow: [110, 148], hand: [106, 180],
      hip: [184, 122], knee: [192, 172], ankle: [214, 184],
      fKnee: [200, 174], fAnkle: [222, 186],
    },
  },
  'hip-circles': { props: [], start: side(), end: side({ hip: [158, 122], knee: [184, 148], ankle: [196, 176], heel: [188, 182], toe: [214, 178] }) },
  'ankle-rocks': { props: [], start: side(), end: side({ knee: [176, 164], ankle: [170, 200], heel: [158, 208], toe: [190, 204] }) },
  'arm-circles': { props: [], start: side({ elbow: [148, 76], hand: [124, 76] }), end: side({ elbow: [188, 58], hand: [210, 42] }) },
  'thoracic-opener': {
    props: ['mat'],
    start: {
      view: 'quad',
      head: [78, 118], neck: [96, 124], chest: [118, 128], shoulder: [116, 132],
      elbow: [110, 156], hand: [106, 180],
      fShoulder: [124, 132], fElbow: [120, 156], fHand: [116, 180],
      hip: [184, 128], knee: [192, 172], ankle: [214, 184],
    },
    end: {
      view: 'quad',
      head: [70, 104], neck: [90, 114], chest: [116, 124], shoulder: [112, 120],
      elbow: [128, 96], hand: [146, 74],
      fShoulder: [124, 132], fElbow: [118, 156], fHand: [112, 180],
      hip: [184, 128], knee: [192, 172], ankle: [214, 184],
    },
  },
  'band-pull-apart': {
    props: ['band-hands'],
    start: front({ lElbow: [118, 84], rElbow: [202, 84], lHand: [112, 86], rHand: [208, 86] }),
    end: front({ lElbow: [96, 82], rElbow: [224, 82], lHand: [72, 84], rHand: [248, 84] }),
  },
  marching: { props: [], start: side(), end: side({ knee: [188, 140], ankle: [200, 168], heel: [192, 174], toe: [220, 170], elbow: [154, 100], hand: [144, 118] }) },
  'glute-bridges': { props: ['mat'], start: lie(), end: lie({ hip: [154, 146], fHip: [156, 149] }) },
  'single-leg-bridge': {
    props: ['mat'],
    start: lie({ fKnee: [176, 150], fAnkle: [168, 176], fHeel: [158, 184], fToe: [186, 184] }),
    end: lie({
      hip: [154, 146],
      fHip: [156, 149],
      fKnee: [198, 92],
      fAnkle: [230, 72],
      fHeel: [238, 66],
      fToe: [250, 80],
    }),
  },
  'hip-thrust': {
    props: ['mat', 'bench-thrust'],
    start: lie({
      head: [64, 112], neck: [80, 122], chest: [100, 130], shoulder: [102, 132],
      elbow: [128, 148], hand: [160, 150],
      hip: [168, 164], knee: [214, 128], ankle: [206, 184], heel: [194, 192], toe: [226, 192],
      fShoulder: [104, 134], fElbow: [130, 150], fHand: [162, 152],
      fHip: [170, 166], fKnee: [216, 130], fAnkle: [208, 186],
    }),
    end: lie({
      head: [64, 112], neck: [80, 120], chest: [100, 126], shoulder: [102, 128],
      elbow: [132, 122], hand: [162, 100],
      hip: [168, 108], knee: [216, 108], ankle: [208, 184], heel: [196, 192], toe: [228, 192],
      fShoulder: [104, 130], fElbow: [134, 124], fHand: [164, 102],
      fHip: [170, 110], fKnee: [218, 110], fAnkle: [210, 186],
    }),
  },
  'foam-roll': {
    props: ['mat', 'roller'],
    start: lie({ head: [48, 154], neck: [64, 160], chest: [82, 164], shoulder: [84, 166], hip: [132, 158], fHip: [134, 161], knee: [182, 124], ankle: [172, 174], fKnee: [184, 128], fAnkle: [174, 176] }),
    end: lie({ head: [78, 154], neck: [94, 160], chest: [112, 164], shoulder: [114, 166], hip: [196, 156], fHip: [198, 159], knee: [236, 128], ankle: [226, 176], fKnee: [238, 132], fAnkle: [228, 178], elbow: [142, 172], hand: [168, 174] }),
  },
  rdl: { props: ['dumbbell'], start: side(), end: hingeEnd },
  'good-morning': { props: ['band-back'], start: side(), end: hingeEnd },
  deadlift: { props: ['kettlebell'], start: side({ elbow: [178, 118], hand: [180, 150], fElbow: [170, 120], fHand: [172, 152] }), end: { ...hingeEnd, elbow: [186, 148], hand: [188, 176] } },
  'chair-squat': { props: ['chair'], start: side({ head: [168, 36], neck: [164, 54], chest: [162, 72], shoulder: [164, 74], elbow: [168, 108], hand: [170, 140], hip: [158, 122], knee: [160, 164], ankle: [158, 200], heel: [146, 208], toe: [178, 208], fElbow: [160, 110], fHand: [162, 142] }), end: chairSquatEnd },
  'box-squat': { props: ['chair'], start: side({ head: [168, 36], neck: [164, 54], chest: [162, 72], shoulder: [164, 74], elbow: [176, 100], hand: [168, 90], hip: [158, 122], knee: [160, 164], ankle: [158, 200], fElbow: [168, 102], fHand: [160, 92] }), end: { ...chairSquatEnd, elbow: [146, 108], hand: [154, 96], fElbow: [138, 110], fHand: [146, 98] } },
  'goblet-squat': {
    props: ['dumbbell-chest'],
    start: side({ elbow: [184, 96], hand: [174, 88], fElbow: [176, 98], fHand: [166, 90] }),
    end: { ...squatEnd, elbow: [186, 108], hand: [176, 100], fElbow: [178, 110], fHand: [168, 102] },
  },
  'wall-sit': {
    props: ['wall'],
    start: side({
      head: [146, 36], neck: [144, 54], chest: [142, 72], shoulder: [144, 74],
      elbow: [148, 108], hand: [150, 140],
      hip: [140, 122], knee: [142, 164], ankle: [140, 200], heel: [128, 208], toe: [160, 208],
      fShoulder: [138, 76], fElbow: [140, 110], fHand: [142, 142],
      fHip: [136, 124], fKnee: [138, 166], fAnkle: [136, 201],
    }),
    end: side({
      head: [146, 70], neck: [144, 88], chest: [142, 106], shoulder: [144, 108],
      elbow: [158, 128], hand: [176, 146],
      hip: [142, 146], knee: [180, 150], ankle: [180, 200], heel: [168, 208], toe: [200, 208],
      fShoulder: [138, 110], fElbow: [150, 130], fHand: [168, 148],
      fHip: [138, 148], fKnee: [174, 152], fAnkle: [174, 201], fHeel: [162, 209], fToe: [192, 209],
    }),
  },
  'spanish-squat': {
    props: ['band-knees', 'door'],
    start: side(),
    end: side({
      head: [148, 54], neck: [146, 72], chest: [144, 92], shoulder: [146, 94],
      elbow: [174, 104], hand: [196, 106],
      hip: [112, 138], knee: [154, 162], ankle: [158, 200], heel: [146, 208], toe: [178, 208],
      fShoulder: [140, 96], fElbow: [166, 106], fHand: [188, 108],
      fHip: [106, 140], fKnee: [148, 164], fAnkle: [152, 201],
    }),
  },
  'band-tke': { props: ['band-knees', 'door'], start: side({ knee: [186, 168], ankle: [176, 200], heel: [164, 208], toe: [196, 208] }), end: side() },
  'low-step-up': {
    props: ['step'],
    start: side({
      head: [118, 36], neck: [114, 54], chest: [112, 72], shoulder: [114, 74],
      elbow: [118, 108], hand: [120, 140],
      hip: [108, 122], knee: [110, 164], ankle: [108, 200], heel: [96, 208], toe: [128, 208],
      fShoulder: [108, 76], fElbow: [110, 110], fHand: [112, 142],
      fHip: [102, 124], fKnee: [104, 166], fAnkle: [102, 201],
    }),
    end: side({
      head: [196, 22], neck: [192, 40], chest: [190, 58], shoulder: [192, 60],
      elbow: [196, 94], hand: [198, 126],
      hip: [188, 108],
      knee: [196, 138], ankle: [194, 158], heel: [182, 166], toe: [214, 166],
      fShoulder: [186, 62], fElbow: [188, 96], fHand: [190, 128],
      fHip: [182, 110], fKnee: [176, 140], fAnkle: [174, 158],
      fHeel: [162, 166], fToe: [194, 166],
    }),
  },
  'calf-raises': {
    props: ['wall'],
    start: side({ elbow: [154, 98], hand: [132, 104], fElbow: [148, 100], fHand: [130, 106] }),
    end: side({
      head: [176, 30], neck: [172, 48], chest: [170, 66], shoulder: [172, 68],
      hip: [166, 116], knee: [168, 156],
      ankle: [168, 192], heel: [154, 184], toe: [188, 208],
      fHip: [160, 118], fKnee: [162, 158], fAnkle: [162, 193], fHeel: [148, 185], fToe: [180, 209],
      elbow: [154, 92], hand: [132, 98], fElbow: [148, 94], fHand: [130, 100],
    }),
  },
  'seated-calf': {
    props: ['chair', 'dumbbell'],
    start: side({
      head: [150, 58], neck: [148, 76], chest: [146, 94], shoulder: [148, 96],
      elbow: [152, 128], hand: [154, 156],
      hip: [132, 142], knee: [176, 150], ankle: [176, 188], heel: [164, 196], toe: [196, 196],
      fHip: [126, 144], fKnee: [170, 152], fAnkle: [170, 189], fHeel: [158, 197], fToe: [188, 197],
    }),
    end: side({
      head: [150, 54], neck: [148, 72], chest: [146, 90], shoulder: [148, 92],
      elbow: [152, 124], hand: [158, 148],
      hip: [132, 138], knee: [176, 146], ankle: [178, 176], heel: [168, 166], toe: [198, 196],
      fHip: [126, 140], fKnee: [170, 148], fAnkle: [172, 177], fHeel: [162, 167], fToe: [190, 197],
    }),
  },
  'hamstring-curl': {
    props: ['mat', 'door', 'band-ankle'],
    start: {
      view: 'side',
      facing: -1,
      head: [56, 152], neck: [74, 158], chest: [96, 162], shoulder: [98, 164],
      elbow: [84, 176], hand: [66, 180],
      hip: [158, 166], knee: [208, 168], ankle: [250, 170], heel: [258, 166], toe: [270, 174],
      fShoulder: [100, 166], fElbow: [86, 178], fHand: [68, 182],
      fHip: [160, 168], fKnee: [210, 170], fAnkle: [252, 172],
    },
    end: {
      view: 'side',
      facing: -1,
      head: [56, 152], neck: [74, 158], chest: [96, 162], shoulder: [98, 164],
      elbow: [84, 176], hand: [66, 180],
      hip: [158, 166], knee: [208, 168], ankle: [214, 128], heel: [208, 120], toe: [226, 124],
      fShoulder: [100, 166], fElbow: [86, 178], fHand: [68, 182],
      fHip: [160, 168], fKnee: [210, 170], fAnkle: [216, 130],
    },
  },
  clamshell: {
    props: ['mat'],
    start: lie({ knee: [196, 158], ankle: [184, 178], heel: [174, 186], toe: [202, 186], fKnee: [198, 162], fAnkle: [186, 180] }),
    end: lie({ knee: [210, 108], ankle: [188, 118], heel: [178, 112], toe: [206, 110], fKnee: [198, 162], fAnkle: [186, 180], fHeel: [176, 188], fToe: [204, 188] }),
  },
  'side-lying-abduction': {
    props: ['mat'],
    start: lie({ knee: [204, 168], ankle: [240, 168], heel: [244, 164], toe: [258, 172] }),
    end: lie({ knee: [204, 146], ankle: [240, 136], heel: [244, 130], toe: [258, 140] }),
  },
  'monster-walk': {
    props: ['band-knees'],
    start: front(),
    end: front({ lKnee: [124, 166], rKnee: [196, 166], lAnkle: [118, 200], rAnkle: [202, 200], lHeel: [106, 208], lToe: [132, 208], rHeel: [188, 208], rToe: [216, 208] }),
  },
  'dumbbell-row': {
    props: ['dumbbell-single', 'bench'],
    start: { ...hingeEnd, elbow: [198, 148], hand: [204, 176], fShoulder: [156, 118], fElbow: [136, 140], fHand: [124, 156] },
    end: { ...hingeEnd, elbow: [146, 108], hand: [178, 132], fShoulder: [156, 118], fElbow: [134, 140], fHand: [122, 156] },
  },
  'barbell-row': {
    props: ['barbell'],
    start: { ...hingeEnd, elbow: [186, 148], hand: [188, 176], fElbow: [178, 150], fHand: [180, 178] },
    end: { ...hingeEnd, elbow: [150, 108], hand: [168, 118], fElbow: [146, 112], fHand: [164, 122] },
  },
  'band-rows': { props: ['door', 'band-hands'], start: side({ elbow: [198, 88], hand: [228, 86], fElbow: [190, 90], fHand: [220, 88] }), end: side({ elbow: [146, 98], hand: [186, 108], fElbow: [142, 100], fHand: [180, 110] }) },
  'floor-press': {
    props: ['mat', 'dumbbell'],
    start: lie({ elbow: [108, 148], hand: [108, 126], fElbow: [112, 152], fHand: [112, 130] }),
    end: lie({ elbow: [108, 124], hand: [108, 92], fElbow: [112, 128], fHand: [112, 96] }),
  },
  'band-chest-press': { props: ['door', 'band-hands'], start: side({ elbow: [156, 90], hand: [176, 94] }), end: side({ elbow: [198, 88], hand: [228, 86] }) },
  'push-up': {
    props: ['mat'],
    start: { view: 'push', head: [78, 118], neck: [94, 124], chest: [116, 130], elbow: [112, 154], hip: [176, 136], knee: [214, 148], ankle: [248, 168], hand: [108, 176] },
    end: { view: 'push', head: [78, 142], neck: [94, 146], chest: [116, 150], elbow: [96, 164], hip: [176, 154], knee: [214, 162], ankle: [248, 176], hand: [108, 176] },
  },
  'incline-push-up': {
    props: ['mat', 'incline'],
    start: { view: 'push', head: [92, 96], neck: [108, 106], chest: [128, 116], elbow: [124, 128], hip: [186, 136], knee: [222, 154], ankle: [254, 176], hand: [118, 148] },
    end: { view: 'push', head: [98, 128], neck: [114, 136], chest: [134, 144], elbow: [100, 150], hip: [190, 156], knee: [226, 168], ankle: [254, 184], hand: [118, 148] },
  },
  'overhead-press': { props: ['dumbbell'], start: side({ elbow: [186, 86], hand: [176, 68], fElbow: [178, 88], fHand: [168, 70] }), end: side({ head: [168, 46], neck: [166, 62], chest: [164, 80], shoulder: [166, 82], elbow: [186, 48], hand: [190, 22], fElbow: [178, 50], fHand: [182, 24], hip: [162, 128], knee: [164, 168], ankle: [162, 202] }) },
  'band-overhead': {
    props: ['band-hands'],
    start: side({ elbow: [188, 92], hand: [176, 70], fElbow: [180, 94], fHand: [168, 72] }),
    end: side({ elbow: [178, 46], hand: [176, 22], fElbow: [170, 48], fHand: [168, 24] }),
  },
  'band-high-pull': {
    props: ['band-hands'],
    start: side({ elbow: [176, 118], hand: [178, 150], fElbow: [168, 120], fHand: [170, 152] }),
    end: side({ elbow: [196, 78], hand: [176, 70], fElbow: [188, 80], fHand: [168, 72] }),
  },
  'band-pulldown': {
    props: ['door', 'band-high'],
    start: front({ lElbow: [120, 62], rElbow: [200, 62], lHand: [116, 36], rHand: [204, 36] }),
    end: front({ lElbow: [126, 100], rElbow: [194, 100], lHand: [132, 88], rHand: [188, 88] }),
  },
  'face-pull': { props: ['door', 'band-hands'], start: side({ elbow: [198, 84], hand: [228, 82] }), end: side({ elbow: [156, 78], hand: [164, 66] }) },
  'bicep-curls': { props: ['dumbbell'], start: side(), end: side({ elbow: [176, 108], hand: [184, 76] }) },
  'tricep-extensions': {
    props: ['door', 'band-tricep'],
    start: side({
      elbow: [156, 34], hand: [142, 56],
      fElbow: [150, 36], fHand: [138, 58],
    }),
    end: side({
      elbow: [168, 38], hand: [176, 12],
      fElbow: [162, 40], fHand: [170, 14],
    }),
  },
  'lateral-raise': {
    props: ['dumbbell'],
    start: front(),
    end: front({ lElbow: [100, 84], rElbow: [220, 84], lHand: [76, 82], rHand: [244, 82] }),
  },
  'farmer-carry': { props: ['dumbbell'], start: side(), end: side({ knee: [188, 140], ankle: [200, 168], heel: [192, 174], toe: [220, 170], elbow: [176, 108], hand: [178, 140], fElbow: [168, 110], fHand: [170, 142] }) },
  'bird-dog': {
    props: ['mat'],
    start: {
      view: 'quad',
      head: [78, 118], neck: [96, 124], chest: [118, 128], shoulder: [116, 132],
      elbow: [110, 156], hand: [106, 180],
      hip: [184, 128], knee: [192, 172], ankle: [214, 184],
    },
    end: {
      view: 'quad',
      head: [78, 118], neck: [96, 124], chest: [118, 128], shoulder: [112, 126],
      elbow: [78, 116], hand: [42, 110],
      hip: [184, 128], knee: [192, 172], ankle: [214, 184],
      extKnee: [228, 118], extAnkle: [262, 112],
    },
  },
  'pallof-press': {
    props: ['door', 'band-pallof'],
    start: side({ elbow: [168, 96], hand: [176, 88], fElbow: [162, 98], fHand: [170, 90] }),
    end: side({ elbow: [196, 90], hand: [224, 88], fElbow: [190, 92], fHand: [216, 90] }),
  },
  plank: {
    props: ['mat'],
    start: { view: 'push', head: [78, 128], neck: [94, 132], chest: [116, 136], hip: [176, 140], knee: [214, 152], ankle: [248, 170], hand: [108, 176] },
    end: { view: 'push', head: [78, 128], neck: [94, 132], chest: [116, 136], hip: [176, 140], knee: [214, 152], ankle: [248, 170], hand: [108, 176] },
  },
  'knee-plank': {
    props: ['mat'],
    start: { view: 'push', head: [78, 128], neck: [94, 132], chest: [116, 136], hip: [176, 142], knee: [214, 176], ankle: [236, 184], hand: [108, 176] },
    end: { view: 'push', head: [78, 128], neck: [94, 132], chest: [116, 136], hip: [176, 142], knee: [214, 176], ankle: [236, 184], hand: [108, 176] },
  },
  'side-plank': {
    props: ['mat'],
    start: { view: 'sideplank', head: [78, 150], neck: [92, 156], chest: [112, 160], hip: [168, 166], knee: [214, 172], ankle: [250, 178], elbow: [108, 184], hand: [86, 186] },
    end: { view: 'sideplank', head: [86, 108], neck: [100, 118], chest: [120, 128], hip: [172, 142], knee: [216, 158], ankle: [250, 172], elbow: [108, 184], hand: [86, 186] },
  },
  'step-jacks': {
    props: [],
    start: front(),
    end: front({
      lElbow: [108, 62], rElbow: [212, 62], lHand: [88, 40], rHand: [232, 40],
      lKnee: [124, 166], rKnee: [196, 166], lAnkle: [118, 200], rAnkle: [202, 200],
    }),
  },
  'band-punches': { props: [], start: side({ elbow: [184, 96], hand: [174, 86] }), end: side({ elbow: [206, 84], hand: [236, 80] }) },
  'shadow-box': { props: [], start: side({ elbow: [184, 96], hand: [174, 86] }), end: side({ elbow: [208, 82], hand: [238, 76] }) },
  'kettlebell-swing': { props: ['kettlebell'], start: hingeEnd, end: side({ elbow: [206, 84], hand: [232, 76] }) },
  'childs-pose': {
    props: ['mat'],
    start: {
      view: 'child',
      head: [150, 72], neck: [148, 90], chest: [146, 110], shoulder: [144, 114],
      elbow: [138, 144], hand: [134, 170],
      hip: [154, 148], knee: [170, 186], ankle: [198, 188],
    },
    end: {
      view: 'child',
      head: [86, 174], neck: [104, 168], chest: [126, 162], shoulder: [128, 164],
      elbow: [104, 178], hand: [68, 186],
      hip: [196, 150], knee: [176, 186], ankle: [204, 188],
    },
  },
  'figure-four': {
    props: ['mat'],
    start: lie(),
    end: lie({
      knee: [198, 122], ankle: [186, 176], heel: [174, 184], toe: [206, 184],
      fKnee: [228, 138], fAnkle: [200, 118], fHeel: [192, 112], fToe: [216, 114],
      elbow: [136, 152], hand: [184, 132],
      fElbow: [140, 156], fHand: [188, 136],
    }),
  },
  'foam-roll-glutes': {
    props: ['mat', 'roller'],
    start: {
      view: 'side',
      facing: 1,
      head: [148, 52], neck: [152, 70], chest: [156, 90], shoulder: [158, 94],
      elbow: [146, 128], hand: [128, 176],
      hip: [168, 150], knee: [204, 128], ankle: [214, 176], heel: [206, 184], toe: [230, 184],
      fShoulder: [152, 96], fElbow: [140, 130], fHand: [122, 178],
      fHip: [164, 154], fKnee: [188, 140], fAnkle: [176, 158], fHeel: [168, 162], fToe: [190, 156],
    },
    end: {
      view: 'side',
      facing: 1,
      head: [136, 54], neck: [140, 72], chest: [144, 92], shoulder: [146, 96],
      elbow: [134, 130], hand: [116, 176],
      hip: [156, 150], knee: [192, 128], ankle: [202, 176], heel: [194, 184], toe: [218, 184],
      fShoulder: [140, 98], fElbow: [128, 132], fHand: [110, 178],
      fHip: [152, 154], fKnee: [176, 140], fAnkle: [164, 158], fHeel: [156, 162], fToe: [178, 156],
    },
  },
  'hamstring-stretch': {
    props: ['mat'],
    start: lie({ knee: [204, 150], ankle: [236, 168], heel: [240, 164], toe: [254, 172] }),
    end: lie({
      knee: [176, 108], ankle: [176, 62], heel: [168, 54], toe: [190, 56],
      elbow: [132, 128], hand: [158, 96],
      fElbow: [134, 132], fHand: [160, 100],
    }),
  },
  'chest-opener': { props: [], start: side({ elbow: [168, 80], hand: [156, 80] }), end: side({ elbow: [128, 72], hand: [92, 68], fElbow: [150, 78], fHand: [112, 74] }) },
  'hip-flexor-stretch': { props: [], start: side(), end: side({ fKnee: [156, 168], fAnkle: [132, 200], knee: [188, 148], ankle: [200, 200] }) },
  'bodyweight-squats': { props: [], start: side(), end: squatEnd },
  'reverse-lunges': { props: [], start: side(), end: lungeEnd },
  'walking-lunge': { props: [], start: side(), end: lungeEnd },
  'split-squat': { props: [], start: side(), end: lungeEnd },
  'jump-squat': { props: [], start: squatEnd, end: side({ ankle: [166, 176], heel: [154, 184], toe: [186, 184] }) },
  'jumping-jack': {
    props: [],
    start: front(),
    end: front({ lHand: [88, 40], rHand: [232, 40], lAnkle: [118, 200], rAnkle: [202, 200] }),
  },
  running: { props: [], start: side(), end: side({ knee: [192, 138], ankle: [208, 164] }) },
  burpee: {
    props: ['mat'],
    start: { view: 'push', head: [78, 118], neck: [94, 124], chest: [116, 130], hip: [176, 136], knee: [214, 148], ankle: [248, 168], hand: [108, 176] },
    end: side(),
  },
  'rotational-lunge': { props: [], start: side(), end: lungeEnd },
  crunch: { props: ['mat'], start: lie(), end: lie({ head: [78, 122], neck: [90, 134], chest: [104, 146], shoulder: [106, 148] }) },
  'sit-up': { props: ['mat'], start: lie(), end: lie({ head: [96, 116], neck: [108, 130], chest: [122, 144] }) },
  'bicycle-crunch': { props: ['mat'], start: lie(), end: lie({ head: [70, 138], knee: [184, 138] }) },
  'russian-twist': {
    props: ['mat'],
    start: side({
      head: [124, 72], neck: [132, 88], chest: [142, 108], shoulder: [144, 110],
      elbow: [158, 124], hand: [172, 118], fElbow: [152, 126], fHand: [166, 120],
      hip: [168, 158], knee: [198, 136], ankle: [214, 172], heel: [206, 180], toe: [230, 180],
      fHip: [162, 160], fKnee: [192, 138], fAnkle: [208, 174],
    }),
    end: side({
      head: [112, 76], neck: [122, 92], chest: [136, 110], shoulder: [138, 112],
      elbow: [150, 108], hand: [132, 98], fElbow: [146, 112], fHand: [128, 102],
      hip: [168, 158], knee: [198, 136], ankle: [214, 172], heel: [206, 180], toe: [230, 180],
      fHip: [162, 160], fKnee: [192, 138], fAnkle: [208, 174],
    }),
  },
};

function dist(a, b) {
  if (!a || !b) {
    return Infinity;
  }
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function plantFoot(pose, ankleKey, heelKey, toeKey) {
  const ankle = pose[ankleKey];
  if (!ankle) {
    return;
  }
  if (!pose[heelKey] || dist(pose[heelKey], ankle) > 26) {
    pose[heelKey] = [ankle[0] - 12, ankle[1] + 8];
  }
  if (!pose[toeKey] || dist(pose[toeKey], ankle) > 28) {
    pose[toeKey] = [ankle[0] + 16, ankle[1] + 8];
  }
}

function withPlantedFeet(pose) {
  if (!pose || pose.view === 'front' || pose.view === 'quad' || pose.view === 'push' || pose.view === 'sideplank' || pose.view === 'child') {
    return pose;
  }
  const next = { ...pose };
  plantFoot(next, 'ankle', 'heel', 'toe');
  plantFoot(next, 'fAnkle', 'fHeel', 'fToe');
  return next;
}

export function getPoseFamily(poseKey) {
  const family = POSE_FAMILIES[poseKey] || POSE_FAMILIES.stand;
  return {
    ...family,
    start: withPlantedFeet(family.start),
    end: withPlantedFeet(family.end),
  };
}
