export function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

export const CHATTER = [
  'Think about why, not just what.',
  'Notice which square that piece controls.',
  'This is the idea you want to remember.',
  'Slow is smooth, smooth is fast.',
  'Feel the structure, not the moves.',
]

export const HOME_GREETINGS = [
  'Ready for 1.c4?',
  'Let us make the English automatic.',
  'Twelve minutes, one line, it sticks.',
  'I will show you, then you show me.',
  'English first. Everything else later.',
]

export const LEARN_INTRO = [
  'Follow the arrow. Play the move yourself — that is how it sticks.',
  'Your move is highlighted. Play it, I will answer for Black.',
  'Arrow on the board. You play White, I handle Black.',
]

export const LEARN_DONE = [
  'That is the whole line. Now prove it — same line, no arrows.',
  'Line learnt. Next run: no arrows, one clean pass.',
  'Done reading. Now play it cold.',
]

export const PRAISE = ['Clean.', 'Yes.', 'Exactly.', 'Good.', 'That is the one.', 'Nice and natural.']

export const TEST_INTRO = [
  'No arrows now. Play the line out.',
  'Your memory, not mine. Go.',
  'Same line, no help. Take your time.',
]

export const RESTART = [
  'Back to move one. It will stick this time.',
  'Again from the top — no arrows.',
  'Reset. Play it through.',
]

export const DONE = [
  'Perfect run. That line is yours.',
  'Clean sheet. Next time it will feel obvious.',
  'Done — that one is in the books.',
]

export const RANDOM_INTRO = [
  'Some line from the repertoire. Work out which one, then play it.',
  'Random line. Read his moves, answer correctly.',
  'Unknown opponent move — adapt and play the right line.',
]

export const wrongLearn = (played: string, expected: string) => [
  `That is ${played}. The move here is ${expected}.`,
  `Not ${played} — play ${expected}.`,
  `${expected}, not ${played}. Look at the arrow.`,
]

export const wrongTest = (played: string, expected: string) => [
  `${played} is not the line. It is ${expected} — from the top.`,
  `Missed it: ${expected}, not ${played}. Reset.`,
  `The move was ${expected}. Start again.`,
]
