// Bank soal. Urutan di sini = urutan nomor di ujian.
// TWK & TIU : s, m (materi), q (soal), o (5 opsi A-E), a (indeks kunci 0-4), p (pembahasan)
// TKP       : s, m, q, o (5 opsi), sk (skor tiap opsi A-E, 1-5), p (pembahasan)
window.SOAL = [
{s:"TWK",m:"Nasionalisme",q:"Deklarasi Djuanda 13 Desember 1957 menegaskan bahwa laut di antara pulau-pulau Indonesia merupakan bagian dari wilayah NKRI. Konsep negara kepulauan tersebut memperoleh pengakuan internasional melalui ...",
 o:["Konferensi Meja Bundar 1949","Konferensi Asia Afrika 1955","Piagam PBB 1945","Perjanjian Linggarjati 1946","Konvensi Hukum Laut PBB (UNCLOS) 1982"],a:4,
 p:"Konsep negara kepulauan dari Deklarasi Djuanda diakui dunia lewat UNCLOS 1982 (diratifikasi dengan UU No. 17 Tahun 1985)."},
{s:"TWK",m:"Empat Konsensus Kebangsaan",q:"Sekelompok warga merasa hak konstitusionalnya dirugikan oleh sebuah undang-undang dan ingin agar undang-undang itu dinyatakan bertentangan dengan UUD NRI 1945. Lembaga yang berwenang mengadili permohonan tersebut adalah ...",
 o:["Majelis Permusyawaratan Rakyat","Dewan Perwakilan Rakyat","Mahkamah Agung","Komisi Yudisial","Mahkamah Konstitusi"],a:4,
 p:"Pasal 24C ayat (1): MK berwenang menguji UU terhadap UUD. MA menguji peraturan di bawah UU terhadap UU."},
{s:"TIU",m:"Silogisme",q:"Premis 1: Jika hujan deras turun, maka jalan tergenang. Premis 2: Jika jalan tergenang, maka lalu lintas macet. Premis 3: Hari ini lalu lintas tidak macet. Kesimpulan yang pasti benar adalah ...",
 o:["Hujan deras turun.","Jalan tergenang.","Jalan tidak tergenang, tetapi hujan deras turun.","Jalan tidak tergenang dan hujan deras tidak turun.","Hujan deras turun, tetapi lalu lintas lancar."],a:3,
 p:"Kontraposisi berantai: tidak macet → tidak tergenang → tidak hujan deras."},
{s:"TIU",m:"Deret angka",q:"Suku berikutnya dari deret 4, 7, 11, 18, 29, ... adalah ...",
 o:["40","43","45","47","49"],a:3,p:"Setiap suku adalah jumlah dua suku sebelumnya: 18 + 29 = 47."},
{s:"TKP",m:"Pelayanan Publik",q:"Pukul 15.45, seorang warga tiba di loket untuk mengurus dokumen yang butuh waktu proses lebih lama daripada sisa jam layanan (loket tutup pukul 16.00). Sikap Anda ...",
 o:["Menyampaikan bahwa loket hampir tutup dan meminta warga datang kembali besok.","Memeriksa kelengkapan berkas, menjelaskan sisa alur, dan memberi nomor antrean prioritas esok hari agar warga tidak mengantre ulang.","Tetap memproses berkas hingga selesai meskipun melewati jam layanan.","Menyarankan warga memakai jasa calo agar urusannya lebih cepat.","Menjelaskan persyaratan dengan lengkap, lalu meminta warga kembali besok pagi."],sk:[2,5,4,1,3],
 p:"Skor 5: proaktif, sesuai prosedur, dan tidak merugikan warga. Calo (skor 1) melanggar aturan."},
{s:"TKP",m:"Adaptasi terhadap Perkembangan TIK",q:"Anda menerima email dari \u201ctim IT\u201d yang meminta Anda mengeklik sebuah tautan untuk \u201cmemperbarui akun\u201d sebelum akun diblokir. Sikap Anda ...",
 o:["Mengeklik tautan itu untuk memastikan kebenarannya.","Tidak mengeklik dan menghapus email tersebut.","Meneruskan email itu kepada rekan agar mereka memperbarui akun.","Tidak mengeklik dan mengabaikan email tersebut.","Tidak mengeklik, memverifikasi kepada tim TI melalui kanal resmi, melaporkan email itu, dan mengingatkan rekan."],sk:[2,4,1,3,5],
 p:"Skor 5: verifikasi lewat kanal resmi, lapor, dan peringatkan rekan."}
];
