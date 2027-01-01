// Grades (classroom ADR 0011): every play ends with one, 0 to 100, and a level's is its best play plus 10 for each other
// good play. A good play is finished and at least half right. classroom works out a signed-in player's level the same way.
const PER_EXTRA = 10;

// List Tracer: 100 at 10 right, but under half right, never more than the percent right.
export const listTracer = (right, tries, finished) => {
  const half = right * 2 >= tries;
  const full = Math.min(right, 10) * 10;
  return { grade: half ? full : Math.min(full, Math.round((right / tries) * 100)), good: finished && tries > 0 && half };
};

// Finish the Sentence: 100 for finishing, whatever the picks, since guessing what AI says has no wrong answers.
export const nextWord = (rounds, of) => ({ grade: Math.round((rounds / of) * 100), good: rounds === of });

// The plays kept on a device: how many good ones, and the best one's grade and whether it was good.
export const add = (kept, { grade, good }) => {
  const goods = (kept?.goods ?? 0) + (good ? 1 : 0);
  const better = !kept || grade > kept.top || (grade === kept.top && good);
  return better ? { top: grade, topGood: good, goods } : { ...kept, goods };
};
export const level = ({ top, topGood, goods }) => {
  const extra = goods - (topGood ? 1 : 0);
  return { top, extra, grade: Math.min(100, top + extra * PER_EXTRA) };
};

export const why = ({ top, extra }) => `Best play ${top}%${extra ? `, plus ${extra * PER_EXTRA}% for ${extra} other good ${extra === 1 ? "play" : "plays"}` : ""}.`;
