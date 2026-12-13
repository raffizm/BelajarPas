import { learningApproaches } from '../data/questions';

export function calculateResult(answers) {
  const selected = Object.values(answers);
  if (selected.length !== 8 || selected.some((answer) => !answer)) throw new Error('Semua pertanyaan harus dijawab.');
  const score = selected.reduce((total, answer) => total + answer.score, 0);
  const approachCounts = selected.reduce((counts, answer) => {
    counts[answer.type] = (counts[answer.type] || 0) + 1;
    return counts;
  }, {});
  const tieOrder = ['terstruktur', 'praktis', 'eksploratif', 'kolaboratif'];
  const dominantType = tieOrder.reduce((best, type) => (approachCounts[type] || 0) > (approachCounts[best] || 0) ? type : best, tieOrder[0]);
  const level = score <= 21
    ? { title: 'Bangun Fondasi', description: 'Kamu sedang menemukan pola belajar yang paling mendukungmu. Mulailah dari kebiasaan kecil dan realistis agar proses belajar terasa lebih ringan.' }
    : score <= 26
      ? { title: 'Mulai Terarah', description: 'Kamu sudah memiliki beberapa strategi yang bisa diandalkan. Dengan sedikit konsistensi dan evaluasi, kebiasaan belajarmu dapat berkembang lebih jauh.' }
      : { title: 'Siap Berkembang', description: 'Kamu menunjukkan kesiapan yang baik dalam mengelola proses belajar. Pertahankan strategi yang efektif dan terus tantang dirimu dengan target baru.' };
  return { score, maxScore: 32, level, dominant: learningApproaches[dominantType], dominantType, approachCounts };
}
