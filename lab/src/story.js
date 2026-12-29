// The whole run of Mad Dog 2021. The times are the ones in the Unity timelines: when someone can be hit, when they fire, what comes next.
// Fields: clip and where in it to start; early: shooting in this window is cheating [from, to, if you hit, if you miss];
// hit: the fair window [from, to, next]; die: when they shoot you; next: [time, beat]; hold: the clip waits [from, until];
// then: [time, clip] swaps the clip; say: voice lines; door: which door opens; back: where a new quarter puts you.
export const BEATS = {
  mhello: { who: 'mad', clip: 'mhello', early: [0, 18.08, 'mmad', 'msad'], next: [17.95, 'mdraw'], back: ['mhello', 13.4] },
  mdraw: { who: 'mad', clip: 'mdraw', early: [0, 7.97, 'mmad', 'msad'], hit: [7.97, 10, 'mdies'], die: 10 },
  mdies: { who: 'mad', clip: 'mdies', hit: [.6, 20.95, 'mfast'], next: [20.95, 'sintro'], down: 1 },
  mfast: { who: 'mad', clip: 'mfast', next: [3, 'sintro'], down: 1 },
  mmad: { who: 'mad', clip: 'mmad', sign: 'CHEAT!', hit: [.6, 10.62, 'mfast'], next: [10.62, 'sintro'], down: 1 },
  msad: { who: 'mad', clip: 'msad', sign: 'MISSED!', hit: [.4, 3.43, 'mmad'], die: 3.43 },
  sintro: { who: 'sheriff', clip: 'sintro', door: 'sheriff', early: [0, 46.1, 'sshot', 'sdraw'], next: [46.1, 'sdraw'], back: ['sintro', 42.8] },
  sdraw: { who: 'sheriff', clip: 'sdraw', hit: [.5, 2.783, 'sshot'], die: 2.783 },
  sshot: { who: 'sheriff', clip: 'sshot', next: [12.9, 'ambush1'], down: 1 },
  c1: { who: 'c1', clip: 'c1', hit: [0, 6, 'c1d'], die: 6, then: [6, 'c1x'], say: [[0, 'creak'], [1.05, 'overhere'], [6.8, 'gothim']] },
  c1d: { who: 'c1', clip: 'c1d', say: [[.3, 'nevermind']], next: [7.03, 'b1'], gone: 1 },
  c2: { who: 'c2', clip: 'c2', door: 'c2', hit: [0, 6, 'c2d'], die: 6, hold: [2.92, 6], say: [[0, 'creak'], [.4, 'overhere'], [7.23, 'gothim']] },
  c2d: { who: 'c2', clip: 'c2d', next: [4.03, 'b2'], down: 1 },
  b1: { who: 'b1', clip: 'b1', door: 'b1', hit: [0, 5.02, 'b1d'], die: 5.02, hold: [1.83, 5.02], say: [[0, 'creak'], [.2, 'overhere']] },
  b1d: { who: 'b1', clip: 'b1d', next: [4.57, 'j'], down: 1 },
  b2: { who: 'b2', clip: 'b2', door: 'b2', hit: [0, 5.52, 'b2d'], die: 5.52, hold: [2.4, 5.52], say: [[0, 'creak']] },
  b2d: { who: 'b2', clip: 'b2d', next: [4.53, 'j'], down: 1 },
  j: { who: 'j', clip: 'j', door: 'j', hit: [0, 6.02, 'jd'], die: 6.02, hold: [2.98, 6.02], say: [[0, 'creak'], [.4, 'aintlookin'], [6.6, 'igothim']] },
  jd: { who: 'j', clip: 'jd', next: [4.17, 'ambush4'], down: 1 },
  l1: { who: 'l1', clip: 'l1a', hit: [0, 6, 'l1d'], die: 6, then: [6, 'l1'], say: [[.72, 'gonow'], [6.8, 'gothim']] },
  l1d: { who: 'l1', clip: 'l1d', say: [[.3, 'nevermind']], next: [7.03, 'v'], down: 1 },
  l2: { who: 'l2', clip: 'l2a', door: 'l2', hit: [0, 6, 'l2d'], die: 6, then: [6, 'l2'], say: [[0, 'creak'], [1.05, 'overhere'], [6.8, 'gothim']] },
  l2d: { who: 'l2', clip: 'l2d', say: [[.3, 'nevermind']], next: [7.03, 'v'], down: 1 },
  v: { who: 'v', clip: 'v', door: 'v', hit: [0, 8.48, 'vd'], die: 8.48, then: [8.48, 'vx'], say: [[0, 'creak'], [.05, 'gonow'], [9.32, 'gothim']] },
  vd: { who: 'v', clip: 'vd', next: [3.05, 'bad'], down: 1 },
  dcheat: { who: 'bad', clip: 'dcheat', door: 'bad', next: [56.2, 'ddraw'], back: ['ddraw', 0] },
  dcalm: { who: 'bad', clip: 'dcalm', door: 'bad', next: [6.3, 'dclean'], back: ['ddraw', 0] },
  dclean: { who: 'bad', clip: 'dclean', next: [27.9, 'ddraw'], back: ['ddraw', 0] },
  ddraw: { who: 'bad', clip: 'ddraw', early: [0, 12.62, 'dgood', 'dshoot'], hit: [12.62, 13.94, 'dgood'], die: 13.94, back: ['ddraw', 0] },
  dgood: { who: 'bad', clip: 'dgood', next: [18.5, 'end'], down: 1 },
  dshoot: { who: 'bad', clip: 'dshoot', sign: 'MISSED!', hit: [.4, 3.43, 'dgood'], die: 3.43 },
};
// what each part needs loaded; the ambushes are drawn at random, two ways each, like the original
export const PARTS = [['mhello', 'mdraw', 'mmad', 'msad', 'mdies', 'mfast'], ['sintro', 'sdraw', 'sshot'], ['c1', 'c1x', 'c1d', 'c2', 'c2d'], ['b1', 'b1d', 'b2', 'b2d'], ['j', 'jd'], ['l1a', 'l1', 'l1d', 'l2a', 'l2', 'l2d'], ['v', 'vx', 'vd'], ['dcheat', 'dcalm', 'dclean', 'ddraw', 'dgood', 'dshoot']];
// where the capture camera stood: metres from the player and compass bearing, 0 straight up the street, positive to the right
export const SPOTS = { mad: [5, 4], sheriff: [5.4, -5], c1: [7.9, -129], c2: [4.4, -109.3], b1: [7.9, -146.8], b2: [7.7, 153], j: [2.2, 145], l1: [9.4, -36.3], l2: [5.6, -56.2], v: [5.8, 37], bad: [5.4, 53] };
export const LINES = {
  mhello: [[.4, 2, 'Hey there, Ranger!'], [2.8, 5.6, 'I hear you come to town looking for Mad Dog McGee.'], [6.3, 8.2, 'Well…'], [9, 10.9, 'My name’s Mad Dog McGee.'], [11.6, 13.1, 'And your name is dead!'], [13.6, 17.4, 'Now snag that smoke wagon and let’s dance, hombre!']],
  mdraw: [[12.2, 14.8, 'Too fast for you, hombre.'], [16.7, 17.6, 'Maybe next time.']],
  mdies: [[1.3, 2, 'Damn it!'], [4.4, 6.3, 'No good, dirty, rotten…'], [9.7, 11.6, 'You may have beat me, Ranger, but…'], [12.4, 19.8, 'Now you’re gonna have to deal with my kin. And they’re gonna tear you limb from limb.']],
  mmad: [[2.1, 4.4, 'You damn dirty cheat!'], [5.3, 7.3, 'I’ll see you in hell.']],
  msad: [[2, 3.3, 'You damn cheat!'], [5.3, 8.2, 'I thought you rangers were supposed to be honorable.']],
  dcalm: [[.1, 1.2, 'Ranger?'], [4.9, 6.3, 'I’m calling you out, boy.']],
  dclean: [[.1, 6.2, 'Name’s Big Dog McGee. You just killed my little brother.'], [7.8, 9, 'And…'], [9.5, 11.8, 'about a dozen of my kin.'], [12.7, 14, 'But you know what?'], [15.1, 16.1, 'They was dirt.'], [16.9, 18.2, 'They was worse than dirt.'], [18.6, 20.9, 'They was dogs!'], [21.4, 22.2, 'But you?'], [22.7, 25, 'You put them down good.'], [25.5, 27.9, 'You put ’em down fair.']],
  dcheat: [[7.6, 9.5, 'I’m calling you out, Ranger!'], [12, 13.6, 'Name’s Big Dog.'], [15.1, 18.5, 'You just killed my little brother.'], [19, 20, 'But you know what?'], [21.1, 22, 'He was dirt.'], [22.4, 26, 'He was worse than dirt. He was a dog.'], [26.5, 27.5, 'But you…'], [29.2, 30.3, 'You’re a cheat.'], [30.7, 36, 'You shot him dead like a dog before he even drew on you.'], [37, 41.2, 'That boy wasn’t right in the head, but he was right about one thing!'], [41.9, 43.7, 'All lawmen is bastards!'], [44.8, 47.6, 'And I’m gonna put you in the ground, you bastard.'], [48.4, 53, 'Now you best get ready to die, and don’t you dare think about cheating!'], [53.4, 56.2, 'Or I swear I’ll put a bullet in your brain faster than you can blink.']],
  ddraw: [[.4, 1.6, 'Get ready to draw.'], [19.2, 20.3, 'Sorry, Ranger.'], [21.1, 24.3, 'Can’t say it ever feels good to put down a dog, but…'], [25.3, 28.4, 'But you, one bad dog.']],
  dgood: [[.3, 2.2, 'Oh, damn it!'], [5.3, 7, 'Whoo! You got me, Ranger.'], [12.8, 16.3, 'You’re pretty good.']],
  dshoot: [[6.6, 8.1, 'Too fast for you, Ranger!'], [10.1, 13.2, 'Can’t say it ever feels good to put down a dog, but…'], [13.7, 15.2, 'He’s one bad dog.']],
  sintro: [[0, 3.4, 'Holy hellfire! Ranger!'], [5.7, 9, 'You just shot my dog McGee!'], [11.2, 14.4, 'You know, 20 men tried to take him.'], [15.1, 17.4, 'And 20 men made the slip.'], [18.3, 20.4, 'But not you, Ranger!'], [22.4, 26.6, 'That boy was vicious. He was a killer.'], [27.6, 32.2, 'But god damn it, he was my kin, and he was only 24.'], [34, 36, 'Now I’m sorry, Ranger.'], [36.8, 40.1, 'But my auntie’d never forgive me if I let you walk out this town'], [40.1, 42.3, 'without answering for what you just done.'], [43.4, 46.1, 'Now get ready to draw.']],
  sdraw: [[5.3, 7.4, 'I’m sorry, Ranger.'], [8.4, 12, 'God forgive me for what I’ve done.']],
  sshot: [[5, 7, 'Oh, he got me.'], [8.3, 11, 'But you ain’t got us!'], [11, 13.4, 'Get him, boys!']],
  overhere: 'Over here, Ranger!', gothim: 'Hoo-wee! Looks like I got him!', nevermind: 'Oh damn, never mind!', gonow: 'Go now, quick, while he ain’t lookin’!', aintlookin: 'He ain’t lookin’!', igothim: 'Woo-hoo! I got him!',
};
