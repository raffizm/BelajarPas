// Skor 1–4 mengukur kesiapan strategi belajar; tipe dipakai untuk mengenali pendekatan dominan.
export const questions = [
  { id: 1, text: 'Saat mulai mempelajari topik yang benar-benar baru, apa yang paling membantu?', options: [
    { text: 'Membuat rangkuman dan urutan materi terlebih dahulu.', score: 4, type: 'terstruktur' },
    { text: 'Mencari tahu gambaran besarnya dan mengeksplorasi sendiri.', score: 2, type: 'eksploratif' },
    { text: 'Langsung mencoba contoh atau latihan sederhana.', score: 4, type: 'praktis' },
    { text: 'Berdiskusi dengan teman atau orang yang lebih paham.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 2, text: 'Ketika menemukan materi yang terasa sulit, biasanya kamu…', options: [
    { text: 'Memecahnya menjadi bagian kecil dan mempelajarinya satu per satu.', score: 4, type: 'terstruktur' },
    { text: 'Mencari sumber lain sampai menemukan penjelasan yang masuk akal.', score: 4, type: 'eksploratif' },
    { text: 'Mencoba mengerjakan soal atau praktik yang berkaitan.', score: 2, type: 'praktis' },
    { text: 'Meminta bantuan dan membahasnya bersama orang lain.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 3, text: 'Cara terbaik untuk mengingat informasi menurut pengalamanmu adalah…', options: [
    { text: 'Menulis poin penting, catatan, atau daftar ringkas.', score: 4, type: 'terstruktur' },
    { text: 'Menghubungkan informasi dengan ide atau hal yang sudah kuketahui.', score: 4, type: 'eksploratif' },
    { text: 'Mengulang melalui latihan dan penerapan langsung.', score: 4, type: 'praktis' },
    { text: 'Menjelaskan kembali materi kepada teman.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 4, text: 'Saat mengerjakan tugas, situasi yang paling membuatmu nyaman adalah…', options: [
    { text: 'Memiliki target, jadwal, dan langkah kerja yang jelas.', score: 4, type: 'terstruktur' },
    { text: 'Punya ruang untuk mencoba pendekatan yang berbeda.', score: 2, type: 'eksploratif' },
    { text: 'Tahu hasil konkret yang harus dibuat atau diselesaikan.', score: 4, type: 'praktis' },
    { text: 'Bisa bertukar ide dan membagi peran dengan tim.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 5, text: 'Apa yang biasanya membuatmu lebih bersemangat untuk belajar?', options: [
    { text: 'Melihat progres yang terukur dari target ke target.', score: 4, type: 'terstruktur' },
    { text: 'Menemukan wawasan baru yang memancing rasa ingin tahu.', score: 4, type: 'eksploratif' },
    { text: 'Menyadari bahwa kemampuanmu meningkat lewat praktik.', score: 4, type: 'praktis' },
    { text: 'Mendapat dukungan dan semangat dari lingkungan belajar.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 6, text: 'Jika memiliki waktu belajar 30 menit, kamu cenderung…', options: [
    { text: 'Membagi waktu untuk membaca, mencatat, dan meninjau ulang.', score: 4, type: 'terstruktur' },
    { text: 'Membaca atau menonton materi yang paling menarik perhatian.', score: 2, type: 'eksploratif' },
    { text: 'Menggunakan sebagian besar waktu untuk mengerjakan latihan.', score: 4, type: 'praktis' },
    { text: 'Belajar bersama atau melakukan sesi tanya jawab singkat.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 7, text: 'Setelah menyelesaikan satu materi, langkah berikutnya yang paling cocok bagimu…', options: [
    { text: 'Mengecek kembali catatan dan memastikan semua poin dipahami.', score: 4, type: 'terstruktur' },
    { text: 'Mencari keterkaitan materi dengan topik lain.', score: 4, type: 'eksploratif' },
    { text: 'Mencoba tantangan atau proyek kecil.', score: 4, type: 'praktis' },
    { text: 'Mendiskusikan pemahaman dengan teman.', score: 2, type: 'kolaboratif' }
  ]},
  { id: 8, text: 'Hal yang paling ingin kamu tingkatkan dari kebiasaan belajarmu adalah…', options: [
    { text: 'Konsistensi dan pengelolaan waktu.', score: 4, type: 'terstruktur' },
    { text: 'Rasa ingin tahu dan kemampuan mencari referensi.', score: 4, type: 'eksploratif' },
    { text: 'Kemampuan menerapkan teori menjadi hasil nyata.', score: 4, type: 'praktis' },
    { text: 'Keberanian bertanya dan belajar bersama.', score: 4, type: 'kolaboratif' }
  ]}
];

export const learningApproaches = {
  terstruktur: { name: 'Terstruktur', tagline: 'Kamu berkembang dengan arah yang jelas.', description: 'Kamu cenderung nyaman ketika tujuan, urutan, dan progres belajar terlihat. Rencana sederhana dapat membantumu menjaga fokus tanpa merasa kewalahan.', tips: ['Tentukan satu target kecil sebelum mulai belajar.', 'Gunakan daftar tugas atau time-blocking sederhana.', 'Akhiri sesi dengan rangkuman 3 poin penting.'] },
  eksploratif: { name: 'Eksploratif', tagline: 'Rasa ingin tahu adalah bahan bakar belajarmu.', description: 'Kamu menikmati proses menemukan hubungan, mencoba sumber baru, dan memahami alasan di balik suatu konsep. Beri ruang untuk eksplorasi, lalu simpulkan temuanmu.', tips: ['Mulai dengan satu pertanyaan yang ingin kamu jawab.', 'Bandingkan maksimal dua sumber agar eksplorasi tetap fokus.', 'Catat hubungan materi baru dengan hal yang sudah kamu ketahui.'] },
  praktis: { name: 'Praktis', tagline: 'Kamu memahami lewat mencoba dan menerapkan.', description: 'Kamu cenderung lebih mudah menangkap materi ketika bisa langsung menggunakannya. Latihan, simulasi, dan proyek kecil dapat membuat proses belajarmu lebih bermakna.', tips: ['Cari satu latihan singkat setelah mempelajari konsep.', 'Buat proyek mini untuk menerapkan materi.', 'Tinjau kesalahan dan tulis apa yang perlu diperbaiki.'] },
  kolaboratif: { name: 'Kolaboratif', tagline: 'Interaksi membantu ide berkembang.', description: 'Kamu mendapat energi dari bertukar perspektif, berdiskusi, dan menjelaskan ide bersama orang lain. Kolaborasi bisa memperluas pemahaman, selama tetap ada waktu untuk refleksi pribadi.', tips: ['Jadwalkan sesi diskusi singkat dengan teman.', 'Coba jelaskan materi dengan bahasamu sendiri.', 'Sisihkan waktu belajar mandiri untuk mengecek pemahaman.'] }
};
