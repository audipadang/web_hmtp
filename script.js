function spaApp() {
  return {
    current: 'beranda',
    mobileOpen: false,
    submitted: false,
    activeUpdate: null,
    readingUpdate: null,
    updateCategory: 'Semua',
    updatesShown: 4,
    selectedEvent: null,
    contactForm: { name: '', email: '', subject: '', message: '' },
    searchQuery: '',
    searchNotice: '',
    fetchError: '',
    homeEvents: [
      { slug: 'nofor-hmtp', title: 'NOFOR', label: 'NOFOR', tag: 'Kebersamaan', date: 'Agenda Tahunan', desc: 'Rangkaian kegiatan kebersamaan dan penguatan karakter anggota HMTP melalui aktivitas kolaboratif, apresiasi, dan pengembangan solidaritas.', detail: 'NOFOR menghadirkan momentum berkumpulnya anggota dalam suasana hangat dan terarah. Kegiatan ini memadukan nilai kekeluargaan, apresiasi kontribusi, serta penguatan identitas organisasi agar anggota semakin solid dan siap berkontribusi pada program HMTP berikutnya.' },
      { slug: 'wisuda-himpunan', title: 'Wisuda Himpunan', label: 'Wisuda Himpunan', tag: 'Apresiasi', date: 'Agenda Tahunan', desc: 'Momen apresiasi dan pelepasan anggota HMTP yang telah menyelesaikan perjalanan akademiknya dengan kontribusi terbaik bagi himpunan.', detail: 'Wisuda Himpunan menjadi ruang penghargaan bagi anggota yang telah berproses bersama HMTP. Acara ini menekankan nilai terima kasih, kesinambungan jejaring, dan harapan agar lulusan tetap membawa semangat profesional, keselamatan kerja, dan integritas di bidang pertambangan.' }
    ],
    latestArticles: [
      { badge: 'PBAK', title: 'PBAK HMTP: Penyambutan Anggota Baru Pertambangan', excerpt: 'Rangkaian pengenalan himpunan, budaya akademik, dan nilai keselamatan kerja bagi mahasiswa baru.', date: '15 Mei 2026', icon: 'users' },
      { badge: 'Prestasi', title: 'Delegasi HMTP Raih Apresiasi di Ajang Inovasi Tambang', excerpt: 'Tim HMTP menghadirkan gagasan teknis yang relevan dengan efisiensi dan keberlanjutan operasional.', date: '22 Mei 2026', icon: 'award' },
      { badge: 'Workshop', title: 'Pelatihan Dasar Surpac untuk Perencanaan Tambang', excerpt: 'Sesi praktik pemodelan awal untuk memperkuat pemahaman visualisasi data dan alur perencanaan.', date: '2 Juni 2026', icon: 'cpu' }
    ],
    navItems: [
      { key: 'beranda', route: 'beranda', label: 'Beranda' },
      {
        key: 'profil',
        route: 'identitas',
        label: 'Profile',
        children: [
          { route: 'identitas', label: 'Identitas', icon: 'badge-info' },
          { route: 'visi-misi', label: 'Visi dan Misi', icon: 'eye' },
          { route: 'tujuan', label: 'Tujuan', icon: 'target' },
          { route: 'sejarah', label: 'Sejarah', icon: 'history' },
          { route: 'struktur-kepengurusan', label: 'Struktur Kepengurusan', icon: 'network' }
        ]
      },
      { key: 'program-kerja', route: 'program-kerja', label: 'Program Kerja' },
      { key: 'updates', route: 'updates', label: 'Updates' },
      { key: 'kontak', route: 'kontak', label: 'Kontak' }
    ],
    profileTabs: [
      { route: 'identitas', label: 'Identitas' },
      { route: 'visi-misi', label: 'Visi dan Misi' },
      { route: 'tujuan', label: 'Tujuan' },
      { route: 'sejarah', label: 'Sejarah' },
      { route: 'struktur-kepengurusan', label: 'Struktur Kepengurusan' }
    ],
    profileHeroes: {
      identitas: { title: 'IDENTITAS', subtitle: 'Filosofi lambang, jaket himpunan, dan jati diri HMTP PEP Bandung' },
      visimisi: { title: 'VISI DAN MISI', subtitle: 'Arah gerak dan komitmen organisasi HMTP PEP Bandung' },
      tujuan: { title: 'TUJUAN', subtitle: 'Sasaran strategis pengembangan HMTP PEP Bandung' },
      sejarah: { title: 'SEJARAH', subtitle: 'Kabinet dan pengurus HMTP PEP Bandung pada periode sebelumnya' },
      'struktur-kepengurusan': { title: 'STRUKTUR KEPENGURUSAN', subtitle: 'Badan Pengurus Harian dan departemen HMTP PEP Bandung' }
    },
    stats: [
      { label: 'Anggota Aktif', value: '120+', icon: 'users' },
      { label: 'Program Kerja', value: '18', icon: 'clipboard-list' },
      { label: 'Kegiatan/Tahun', value: '24+', icon: 'calendar-check' },
      { label: 'Mitra & Jejaring', value: '10+', icon: 'handshake' }
    ],
    emblemPhilosophy: [
      { name: 'Garis Membentuk Gunung', icon: 'mountain', meaning: 'Menggambarkan berbagai lapisan yang terbentuk dan berbagai macam kandungan mineral yang ada di dalamnya pada setiap lapisan.' },
      { name: 'Tiga Bentuk Gunung Saling Mengisi', icon: 'triangle', meaning: 'Melambangkan terbentuknya sinergitas antara HMTP dengan civitas akademika PEP BANDUNG.' },
      { name: 'Beliung dan Sekop', icon: 'shovel', meaning: 'Simbol yang sering digambarkan dalam dunia pertambangan, yang merepresentasikan kegiatan gali dan muat penambangan.' },
      { name: 'Gerigi K3', icon: 'shield-check', meaning: 'Dalam operasi tambang sendiri diwajibkan untuk mengutamakan Keselamatan dan Kesehatan Kerja.' },
      { name: 'Garis Jaringan', icon: 'network', meaning: 'Penggunaan teknologi yang kedepannya akan semakin berkembang.' },
      { name: 'MINERVASTA', icon: 'book-open', meaning: 'Semboyan HMTP PEP BANDUNG, berasal dari dua kata: Minerva (Bahasa Latin = Bijaksana) dan Asta (Bahasa Sunda = Bumi). Dengan arti, dalam mengelola bahan galian di bumi, kita sebagai orang-orang yang melakukannya harus bijaksana dalam mengambil keputusan dan tindakan.' },
      { name: 'Warna Merah', icon: 'flame', meaning: 'Warna yang beraura kuat, memberi energi untuk menyerukan terlaksananya suatu tindakan, simbol keberanian, kekuatan dan energi, serta melambangkan kegembiraan.' },
      { name: 'Warna Putih', icon: 'circle', meaning: 'Kesucian di mana warna ini berhubungan dengan nilai religius sehingga seluruh kegiatan HMTP PEP BANDUNG berlandaskan nilai-nilai Ketuhanan.' }
    ],
    pdhDetails: [
      { label: '1', value: 'Jaket dengan bahan Americandrill berwarna merah.' },
      { label: '2', value: 'Terdapat logo HMTP PEP BANDUNG di lengan kiri dengan diameter 6 cm.' },
      { label: '3', value: 'Terdapat lambang bendera Indonesia di lengan kanan dengan ukuran 5,5 cm x 3,5 cm.' },
      { label: '4', value: 'Terdapat reflektor berwarna abu-abu pada bagian depan dada dan belakang punggung.' },
      { label: '5', value: 'Terdapat bordir nama pemilik jaket yang berwarna putih dan terletak di atas reflektor bagian dada kanan.' },
      { label: '6', value: 'Terdapat bordir "TEKNOLOGI PERTAMBANGAN atau MINING TECHNOLOGY" di atas reflektor bagian punggung belakang.' },
      { label: '7', value: 'Terdapat hoodiecap dengan dilengkapi tali stooper yang dapat dilepas pasang dengan resleting dan kancing tekan.' },
      { label: '8', value: 'Terdapat kerah menggunakan resleting berwarna merah.' },
      { label: '9', value: 'Terdapat 7 saku, 6 di bagian luar dan 1 di bagian dalam yang memiliki arti kata "TAMBANG".' },
      { label: '10', value: 'Terdapat lidah bahu di samping bagian kanan dan kiri bahu yang disertai dengan kancing berwarna merah.' },
      { label: '11', value: 'Terdapat lidah lengan di dalam lengan kiri dan kanan yang disertai dengan kancing.' },
      { label: '12', value: 'Terdapat kancing tekan berwarna hitam di bagian kerah, pergelangan tangan dan di bagian belakang ventilasi.' },
      { label: '13', value: 'Terdapat ventilasi pada bagian belakang punggung atas.' },
      { label: '14', value: 'Terdapat tali serut di bagian perut dan bagian bawah jaket berwarna hitam.' }
    ],
    missions: [
      'Menyelenggarakan kaderisasi berkelanjutan melalui penanaman nilai integritas, profesionalisme, dan tanggung jawab guna membentuk anggota yang unggul dan berkarakter.',
      'Membangun ekosistem himpunan yang inklusif dan berorientasi pada kesejahteraan anggota melalui sistem kerja yang terarah serta partisipasi aktif seluruh anggota.',
      'Mengembangkan kompetensi akademik dan keprofesian anggota secara adaptif dan aplikatif dalam menjawab dinamika industri.',
      'Memperkuat sinergi strategis dengan alumni dan mitra eksternal guna mendukung pengembangan dan kebermanfaatan demi kepentingan bersama.',
      'Mewujudkan Kalibrasi Progresi melalui penyelarasan nilai, arah, dan langkah strategis yang berlandaskan identitas HMTP PEP Bandung.'
    ],
    orgGoals: [
      'Meningkatkan kualitas keilmuan dan wawasan teknis mahasiswa Teknologi Pertambangan.',
      'Membentuk karakter kepemimpinan yang adaptif, berintegritas, dan bertanggung jawab.',
      'Memperkuat budaya keselamatan kerja (K3) dan profesionalisme dalam aktivitas organisasi.',
      'Mengembangkan jejaring kolaboratif dengan civitas akademika, alumni, dan mitra industri.',
      'Mendorong kegiatan pengabdian masyarakat yang berdampak dan berkelanjutan.',
      'Menumbuhkan solidaritas, regenerasi, dan partisipasi aktif seluruh anggota HMTP.'
    ],
    bph: [
      { role: 'Ketua', name: 'Nama Ketua', desc: 'Koordinator utama, arah kebijakan, dan representasi himpunan.', image: 'ketua himpunan.jpeg' },
      { role: 'Wakil Ketua', name: 'Nama Wakil Ketua', desc: 'Pendamping ketua dan sinkronisasi kinerja departemen.', image: 'wakil ketua himpunan.jpeg' },
      { role: 'Komandan Ekskutif', name: 'Nama Komandan Ekskutif', desc: 'Administrasi, korespondensi, dan dokumentasi organisasi.', image: 'kosek.jpeg' },
      { role: 'Sekretaris 1', name: 'Nama Sekretaris 1', desc: 'Administrasi, korespondensi, dan dokumentasi organisasi.', image: 'sekretaris 1.png' },
      { role: 'Sekretaris 2', name: 'Nama Sekretaris 2', desc: 'Administrasi, korespondensi, dan dokumentasi organisasi.', image: 'sekretaris 2.png' },
      { role: 'Bendahara 1', name: 'Nama Bendahara 1', desc: 'Pengelolaan keuangan, anggaran, dan transparansi dana.', image: 'BENDAHARA 1.jpeg' },
      { role: 'Bendahara 2', name: 'Nama Bendahara 2', desc: 'Pengelolaan keuangan, anggaran, dan transparansi dana.', image: 'BENDAHARA 2.jpeg' }
    ],
    departments: [
      { name: 'Departemen PSDM', focus: 'Pengembangan sumber daya manusia dan kaderisasi.', icon: 'sprout', members: [
        { role: 'Ketua Departemen', name: 'Nama Pengurus', image: 'ketua DEPARTEMEN PSDM.jpeg' },
        { role: 'Devisi Minat dan Bakat', name: 'Nama Pengurus', image: 'Devisi minat dan bakat.jpeg' },
        { role: 'Devisi Kaderisasi', name: 'Nama Pengurus', image: 'Devisi kaderisasi.jpeg' }
      ]},
      { name: 'Departemen Humas', focus: 'Hubungan masyarakat, media, dan relasi eksternal.', icon: 'megaphone', members: [
        { role: 'Ketua Departemen', name: 'Nama Pengurus', image: 'ketua DEPARTEMEN HUMAS.jpeg' },
        { role: 'Devisi Eksternal', name: 'Nama Pengurus', image: 'Devisi eksternal.jpeg' },
        { role: 'Devisi Internal', name: 'Nama Pengurus', image: 'Devisi Internal.jpeg' }
      ]},
      { name: 'Departemen Kominfo', focus: 'Komunikasi dan informasi.', icon: 'radio', members: [
        { role: 'Ketua Departemen', name: 'Nama Pengurus', image: 'ketua DEPARTEMEN kominfo.jpeg' },
        { role: 'Devisi PDD', name: 'Nama Pengurus', image: 'Devisi PDD.jpeg' },
        { role: 'Devisi Jurnalistik', name: 'Nama Pengurus', image: 'Devisi Jurnalistik.jpeg' },
        { role: 'Devisi DKV', name: 'Nama Pengurus', image: 'Devisi Dkv.jpeg' }
      ]},
      { name: 'Departemen Kewirausahaan', focus: 'Kewirausahaan.', icon: 'briefcase', members: [
        { role: 'Ketua Departemen', name: 'Nama Pengurus', image: 'ketua DEPARTEMEN KEWIRUSAHAN.jpeg' },
        { role: 'Anggota', name: 'Nama Pengurus', image: 'Departemen kewirausahaan.jpeg' }
      ]},
      { name: 'Departemen Keagamaan', focus: 'Keagamaan.', icon: 'heart', members: [
        { role: 'Ketua Departemen', name: 'Nama Pengurus', image: 'ketua DEPARTEMEN KEAGAMAAN.jpeg' },
        { role: 'Anggota', name: 'Nama Pengurus', image: 'Departemen keagamaan.jpeg' }
      ]}
    ],
    previousCabinets: [
      {
        slug: 'angkatan-3',
        name: 'ARKATAMA',
        label: 'Kabinet Angkatan 3',
        period: 'Periode 20XX/20XX',
        logo: '',
        vision: 'Menjadikan HMTP-PEP sebagai himpunan mahasiswa yang berkualitas di internal dan memiliki mahasiswa yang saling menjunjung tinggi nilai kekeluargaan kepada seluruh keluarga besar Teknologi Pertambangan PEP, bertanggungjawab, kreatif dan menanamkan rasa peduli terhadap perkuliahan maupun HMTP-PEP',
        missions: [
          'Menjaga nilai kekeluargaan terhadap sesama keluarga besar Teknologi Pertambangan',
          'Menciptakan karakter yang bertanggungjawab dan berkualitas',
          'Menjadikan wadah ekspresi akademik maupun non akademik',
          'Menjadikan wadah aspirasi mahasiswa Teknologi Pertambangan PEP Bandung'
        ]
      },
      {
        slug: 'angkatan-4',
        name: 'ANANTHA',
        label: 'Kabinet Angkatan 4',
        period: 'Periode 20XX/20XX',
        logo: 'kabinet 4.png',
        vision: 'Menjadikan Himpunan Mahasiswa Teknologi Pertambangan yang mengedepankan asas kekeluargaan, memperkuat jaringan alumni dan pengembangan karier, berperan aktif dalam pengembangan kompetensi akademis di ruang lingkup Himpunan, serta meningkatkan kualitas keorganisasian Himpunan Mahasiswa Teknologi Pertambangan.',
        missions: [
          'Menciptakan lingkungan Himpunan Mahasiswa Teknologi Pertambangan yang mengutamakan nilai-nilai kekeluargaan.',
          'Menjaga hubungan dan komunikasi dengan sesama keluarga besar Himpunan Mahasiswa Teknologi Pertambangan.',
          'Menciptakan lingkungan Himpunan yang dapat berdampingan antara kepentingan akademis dan kepentingan Himpunan.',
          'Menerapkan etika organisasi berdasarkan Anggaran Dasar dan Anggaran Rumah Tangga Himpunan Mahasiswa Teknologi Pertambangan.'
        ]
      },
      {
        slug: 'angkatan-5',
        name: 'ANVAYA GANTHA',
        label: 'Kabinet Angkatan 5',
        period: 'Periode 20XX/20XX',
        logo: 'kabinet 5.png',
        vision: 'Mewujudkan lingkungan HMTP PEPB yang menjunjung tinggi kekeluargaan, kedisiplinan, dan memperluas jaringan antar himpunan serta meningkatkan kreativitas, inovasi, sehingga dapat menjadikan wadah aspirasi masyarakat HMTP PEPB.',
        missions: [
          'Menumbuhkan rasa tanggung jawab serta kedisplinan yang berlandaskan kekeluargaan dan solidaritas antar anggota HMTP-PEPB.',
          'Memperluas jaringan dan mempererat hubungan dengan himpunan luar untuk mendukung kemajuan HMTP-PEPB.',
          'Menjadikan HMTP-PEPB sebagai sarana dalam mengembangkan inovasi dan kreativitas.',
          'Mendengarkan dan mewujudkan aspirasi demi meningkatkan kualitas HMTP-PEPB.'
        ]
      },
      {
        slug: 'angkatan-6',
        name: 'VIKARA YATRA',
        label: 'Kabinet Angkatan 6',
        period: 'Periode 20XX/20XX',
        logo: 'kabinet 6.png',
        vision: 'Menjadikan Himpunan Mahasiswa Teknologi Pertambangan Politeknik Energi dan Pertambangan Bandung sebagai sarana pengembangan potensi, inovasi, dan kreativitas bagi masyarakat HMTP dengan memiliki rasa tanggung jawab dan menjunjung tinggi rasa kekeluargaan, serta menjadikan himpunan lebih dikenal dan dapat memperluas jaringan mahasiswa pertambangan antar himpunan.',
        missions: [
          'Mendorong anggota untuk aktif dalam bidang akademik maupun non akademik untuk mengasah kemampuan dan meningkatkan rasa kepercayaan diri.',
          'Menumbuhkan budaya disiplin dan mendorong anggota untuk bertanggung jawab terhadap peran dalam himpunan.',
          'Meningkatkan rasa kepedulian dan menjalankan komunikasi terbuka untuk mempererat hubungan kekeluargaan antar anggota.',
          'Membangun relasi dengan organisasi eksternal dengan menjalin kerjasama aktif melalui forum ataupun kegiatan kolaboratif.'
        ]
      }
    ],
    historyTimeline: [
      {
        label: 'Angkatan 1',
        text: 'Organisasi masih dalam tahap awal pembentukan. Sistemnya belum terlalu terstruktur, tetapi sudah ada fondasi dari Bang Dipo sebagai pencetus — ibaratnya, himpunan masih dalam tahap merintis.'
      },
      {
        label: 'Angkatan 2',
        text: 'Sudah mulai ada keberlanjutan tentang kepemimpinan dengan Syaf’ul sebagai Kahim. Walaupun pada saat itu belum ada wakilnya, fokus organisasi masih ke arah akademik.'
      },
      {
        label: 'Angkatan 3',
        text: 'Struktur organisasi mulai lebih jelas. Angkatan ini dikenal kuat dalam membangun citra himpunan, pemikiran kritis, dan solidaritas antar anggota — bahkan bisa dibilang menjadi dasar penting bagi perkembangan himpunan ke depannya. Peran seperti ketua OSPEK (Bang Rudi) juga mulai terlihat dalam membangun budaya organisasi, karena di situlah awal kejayaan himpunan ini.'
      },
      {
        label: 'Angkatan 4',
        text: 'Sudah mulai muncul pemikiran tentang sistem kepemimpinan yang lebih matang dan siap untuk nanti di dunia kerja, terutama terkait peran ketua dan wakil.'
      },
      {
        label: 'Angkatan 5',
        text: 'Perubahan besar terjadi — angkatan ini bisa disebut sebagai angkatan perintis dalam sistem organisasi yang lebih rapi dan terstruktur. Di bawah kepemimpinan Bang Anderson dan Kak Cut, AD/ART mulai disusun secara lebih terstruktur dan bahkan dilakukan perombakan melalui sidang resmi. Sistem OSPEK juga diperbaiki, dan kaderisasi mulai ditata ulang. Pada fase ini juga muncul buku pedoman kaderisasi dan aturan komitmen sebagai solusi dari perbedaan pandangan dalam organisasi.'
      },
      {
        label: 'Angkatan 6',
        text: 'Himpunan mulai masuk ke fase yang lebih stabil. Anggotanya memiliki pemikiran yang cerdas dan rasa ingin tahu tinggi, serta sudah dibekali ilmu berorganisasi oleh angkatan atas. Walaupun begitu, masih ada tantangan dalam mengelola dampak positif dan negatif dari setiap kegiatan organisasi.'
      }
    ],
    workPrograms: [
      {
        name: 'Departemen PSDM',
        icon: 'sprout',
        focus: 'Pengembangan sumber daya manusia dan kaderisasi.',
        divisions: [
          {
            name: 'Devisi Minat dan Bakat',
            icon: 'sparkles',
            description: 'Program kerja yang berfokus pada pengembangan minat, bakat, kreativitas, dan solidaritas anggota.',
            programs: [
              { title: 'OLALI', desc: 'Olahraga sebulan sekali', image: 'Olali.jpg' },
              { title: 'Mining Quiz', desc: '', image: 'Mining quiz.jpg' },
              { title: 'Pit Talk', desc: '', image: 'Pit Talk.jpg' },
              { title: 'Workshop Competition', desc: '', image: 'Workshop competition.jpg' },
              { title: 'Info Lomba', desc: '', image: 'Info lomba1.jpg' },
              { title: 'Tri Hima Cup', desc: '', image: 'Tri hima cup.jpg' }
            ]
          },
          {
            name: 'Devisi Kaderisasi',
            icon: 'users-round',
            description: 'Program kerja yang berfokus pada kaderisasi dan pembinaan anggota HMTP.',
            programs: [
              { title: 'Buku Panduan Kaderisasi Edisi II', desc: '', image: 'Buku panduan.jpg' },
              { title: 'Buku Kebijakan Kaderisasi', desc: '', image: 'Buku kebijakan.jpg' },
              { title: 'Buku Modul Kaderisasi Masa Internalisasi Semut Merah (MARMER)', desc: '', image: 'Modul kaderisasi.jpg' },
              { title: 'Penindakan', desc: '', image: 'Penindakan.jpg' },
              { title: 'Open Recruitmen', desc: '', image: 'Oprek.jpg' },
              { title: 'Evaluasi Triwulan', desc: '', image: 'Triwulan.jpeg' },
              { title: 'Sidang Pengurus Himpunan', desc: '', image: 'Marmer.jpg' },
              { title: 'Pembekalan Manajemen Organisasi dan Kepemimpinan (PMOK)', desc: '', image: 'Pmok.jpg' }
            ]
          }
        ]
      },
      {
        name: 'Departemen Humas',
        icon: 'megaphone',
        focus: 'Hubungan masyarakat, media, dan relasi internal maupun eksternal.',
        divisions: [
          {
            name: 'Devisi Internal',
            icon: 'users-round',
            description: 'Program kerja yang berfokus pada komunikasi dan relasi internal himpunan.',
            programs: [
              { title: 'Wisuda Non-Formal (Nofor)', desc: '', image: 'wisuda non formal.png' },
              { title: 'Arak-Arakan', desc: '', image: 'arak arakan.png' },
              { title: 'Kajian 3 Prodi', desc: '', image: 'kajian 3 prodi.png' },
              { title: 'APAR', desc: '', image: 'apar.png' },
              { title: 'Safety Talk', desc: '', image: 'safety talk.png' },
              { title: 'Radar', desc: '', image: 'rabu darah.png' },
              { title: 'Division Talk', desc: '', image: 'devision talk.png' },
              { title: 'Piket Mining Area dan Sekretariat', desc: '', image: 'piket mining dan sekretariat.png' },
              { title: 'SINERGI', desc: '', image: 'sinergi 3 prodi.png' },
              { title: 'Field Notes', desc: '', image: 'filed notes.png' },
              { title: 'Podcast', desc: '', image: 'podcast.png' },
              { title: 'Webinar', desc: '', image: 'webinar.png' }
            ]
          },
          {
            name: 'Devisi Eksternal',
            icon: 'handshake',
            description: 'Program kerja yang berfokus pada hubungan eksternal dan kerja sama dengan pihak luar.',
            programs: [
              { title: 'Salinan Silaturahmi', desc: '', image: 'salinan silaturahmi.png' },
              { title: 'Studi Banding', desc: '', image: 'studi banding.png' },
              { title: 'PKM Goes to School', desc: '', image: 'pkm goes to school.png' },
              { title: 'PKM Taring', desc: '', image: 'pkm taring.png' },
              { title: 'PKM', desc: '', image: 'pkm.png' },
              { title: 'Greeting Card', desc: '', image: 'gretting card.png' },
              { title: 'Sapa Alumni', desc: '', image: 'sapa alumni.png' }
            ]
          }
        ]
      },
      {
        name: 'Departemen Kominfo',
        icon: 'radio',
        focus: 'Komunikasi dan informasi.',
        divisions: [
          {
            name: 'Devisi PDD',
            icon: 'camera',
            description: 'Program kerja yang berfokus pada publikasi, dokumentasi, dan desain.',
            programs: [
              { title: 'Highlight Instagram', desc: '', image: 'Highlight Instagram.jpg' },
              { title: 'Spotify Podcast', desc: '', image: 'Spotify podcast.jpg' },
              { title: 'YouTube Podcast', desc: '', image: 'youtube podcast.jpg' },
              { title: 'Penataan Google Drive', desc: '', image: 'Penataan Google Drive.jpg' },
              { title: 'Pembuatan Konten Instagram dan TikTok', desc: '', image: 'Konten Tiktok.jpg' },
              { title: 'Dokumentasi Setiap Kegiatan Himpunan', desc: '', image: 'Postingan Prestasi Anggota Himpunan.jpg' }
            ]
          },
          {
            name: 'Devisi Jurnalistik',
            icon: 'newspaper',
            description: 'Program kerja yang berfokus pada penulisan, liputan, dan konten jurnalistik.',
            programs: [
              { title: 'Podcast', desc: '', image: 'Podcast.jpg' },
              { title: 'Reportase', desc: '', image: 'reportase.jpg' },
              { title: 'Menghimpun Informasi', desc: '', image: 'menghimpun informasi.jpg' },
              { title: 'Merangkum Informasi', desc: '', image: 'notulensi.jpg' },
              { title: 'Pembuatan Caption', desc: '', image: 'caption.jpg' },
              { title: 'Kabar Terkini Seputar Tambang', desc: '', image: 'berita terbaru seputar tambang.jpg' }
            ]
          },
          {
            name: 'Devisi DKV',
            icon: 'palette',
            description: 'Program kerja yang berfokus pada desain visual dan kreativitas.',
            programs: [
              { title: 'Perancangan Tata Letak Konten', desc: '', image: 'Perancangan Tata Letak Konten.jpg' },
              { title: 'Editing Video', desc: '', image: 'Editing Video.jpg' },
              { title: 'Layout Postingan', desc: '', image: 'Layout postingan.jpg' },
              { title: 'Bara Appreciation', desc: '', image: 'Bara Appreciaton.jpg' },
              { title: 'Flyer Hari Besar', desc: '', image: 'Pembuatan flyer hari besar.jpg' },
              { title: 'Pembuatan Logo Kabinet', desc: '', image: 'Perancangan logo Kabinet.png' },
              { title: 'Foto Kabinet', desc: '', image: 'foto kabinet.jpeg' },
              { title: 'Pembuatan Konten Kegiatan', desc: '', image: 'Pembuatan Berita Kegiatan.jpg' },
              { title: 'Pembuatan Maskot HMTP-PEPB', desc: '', image: 'Pembuatan Maskot HMTP-PEPB.jpg' },
              { title: 'Pembuatan Konten Lainnya yang Berkolaborasi dengan Departemen/Divisi Lain', desc: '', image: 'Collab KEWIRAUSAHAAN×KOMINFO.jpg' }
            ]
          }
        ]
      },
      {
        name: 'Departemen Kewirausahaan',
        icon: 'briefcase',
        focus: 'Kewirausahaan.',
        programs: [
          { title: 'Pembuatan Atribut', desc: '', image: 'Pembuatan Atribut.jpg' },
          { title: 'Booth HMTP', desc: '', image: 'booth hmtp.jpg' },
          { title: 'Kedai HMTP', desc: '', image: 'kedai.jpg' },
          { title: 'BISMA', desc: '', image: 'Bisma.jpg' },
          { title: 'Pembuatan dan Penjualan Produk', desc: '', image: 'Pembuatan dan Penjualan Produk.jpg' },
          { title: 'Pemasaran Produk', desc: '', image: 'Promosi via online.jpg' }
        ]
      },
      {
        name: 'Departemen Keagamaan',
        icon: 'heart',
        focus: 'Keagamaan.',
        programs: [
          { title: 'Panti Sosial', desc: '', image: 'PANTI SOSIAL.jpeg' },
          { title: 'Kajian 3 Prodi', desc: '', image: 'KAJIAN 3 PRODI.jpeg' },
          { title: 'Perayaan Hari Besar', desc: '', image: 'perayaan hari besar.jpeg' },
          { title: 'Jumat Suci', desc: '', image: 'JUMAT SUCI NON.jpeg' },
          { title: 'Jumat Amal', desc: '', image: 'JUMAT AMAL.jpeg' },
          { title: 'Religious Quotes', desc: '', image: 'RELIGIOUS QUOTES_N.jpeg' },
          { title: 'Tanzif Al-Masjid', desc: '', image: 'TANZIF AL-MASJID.jpeg' },
          { title: "Ta'jil on the Road", desc: '', image: "TA'JIL ON THE ROAD.jpeg" },
          { title: 'Donasi Indonesia', desc: '', image: 'DONASI INDONESIA.jpeg' }
        ]
      }
    ],
    objectives: [
      {
        area: 'Keilmuan',
        title: 'Pengembangan Akademik & Teknis',
        icon: 'graduation-cap',
        points: [
          'Mendorong literasi teknis pertambangan, keselamatan kerja, dan teknologi pendukung.',
          'Memfasilitasi diskusi, pelatihan, dan berbagi pengetahuan antaranggota.',
          'Menghubungkan pembelajaran kampus dengan konteks praktik lapangan secara bertanggung jawab.'
        ]
      },
      {
        area: 'Kepemimpinan',
        title: 'Kaderisasi & Organisasi',
        icon: 'users-round',
        points: [
          'Membentuk karakter pemimpin yang adaptif, komunikatif, dan berintegritas.',
          'Meningkatkan kapasitas manajemen program, kerja tim, dan pengambilan keputusan.',
          'Menumbuhkan budaya regenerasi dan kolaborasi lintas bidang/divisi.'
        ]
      },
      {
        area: 'Pengabdian Masyarakat',
        title: 'Dampak Sosial & Lingkungan',
        icon: 'heart-handshake',
        points: [
          'Melaksanakan kegiatan yang memberi manfaat nyata bagi masyarakat sekitar.',
          'Menumbuhkan kesadaran atas aspek lingkungan, sosial, dan keberlanjutan.',
          'Mendorong peran aktif mahasiswa pertambangan dalam isu tanggung jawab sosial.'
        ]
      }
    ],
    divisions: [
      { name: 'IPTEK', focus: 'Ilmu Pengetahuan & Teknologi', icon: 'cpu', role: 'Mengembangkan wawasan teknis pertambangan, riset sederhana, pelatihan, dan kegiatan akademik.' },
      { name: 'PSDM', focus: 'Pengembangan SDM', icon: 'sprout', role: 'Mengelola kaderisasi, peningkatan kapasitas anggota, dan penguatan budaya organisasi.' },
      { name: 'Humas', focus: 'Hubungan Masyarakat', icon: 'megaphone', role: 'Membangun komunikasi publik, media, relasi eksternal, dan citra HMTP.' },
      { name: 'Advokasi', focus: 'Advokasi & Kesejahteraan', icon: 'scale', role: 'Menjembatani aspirasi anggota, isu kesejahteraan, serta pendampingan kebutuhan mahasiswa.' },
      { name: 'Mikad', focus: 'Minat & Bakat', icon: 'sparkles', role: 'Memfasilitasi pengembangan minat, bakat, kreativitas, dan solidaritas internal anggota.' }
    ],
    goals: [
      { title: 'Kompetensi Teknis', desc: 'Meningkatkan pemahaman dan keterampilan anggota di bidang teknologi pertambangan.', icon: 'pickaxe' },
      { title: 'Kepemimpinan', desc: 'Membentuk kader organisasi yang adaptif, bertanggung jawab, dan kolaboratif.', icon: 'users-round' },
      { title: 'Jejaring Profesional', desc: 'Memperkuat relasi dengan alumni, kampus, dan mitra industri.', icon: 'network' },
      { title: 'Keselamatan Kerja', desc: 'Menumbuhkan budaya K3 sebagai fondasi aktivitas akademik dan organisasi.', icon: 'shield-check' },
      { title: 'Kontribusi Sosial', desc: 'Mendorong program yang memberi dampak positif bagi masyarakat.', icon: 'heart-handshake' },
      { title: 'Keberlanjutan', desc: 'Mengintegrasikan perspektif lingkungan dan keberlanjutan dalam kegiatan.', icon: 'leaf' }
    ],
    structure: [
      { title: 'Ketua Himpunan', desc: 'Koordinasi strategis dan representasi organisasi.', icon: 'crown' },
      { title: 'Wakil Ketua', desc: 'Sinkronisasi antarbidang dan operasional harian.', icon: 'user-round-check' },
      { title: 'Komandan Ekskutif', desc: 'Administrasi, dokumentasi, dan tata kelola arsip.', icon: 'file-text' },
      { title: 'Bendahara', desc: 'Pengelolaan keuangan dan transparansi anggaran.', icon: 'wallet' },
      { title: 'Bidang Akademik', desc: 'Pengembangan kompetensi teknis pertambangan.', icon: 'graduation-cap' },
      { title: 'Bidang Minat & Bakat', desc: 'Pengembangan anggota dan solidaritas internal.', icon: 'sparkles' }
    ],
    updates: [
      { slug: 'kolaborasi-industri-eksternal', category: 'Eksternal', author: 'Divisi Humas HMTP', date: '5 Mei 2026', title: 'Kolaborasi HMTP dengan Mitra Industri Pertambangan', summary: 'HMTP memperluas jejaring eksternal melalui diskusi kolaborasi program magang, kunjungan, dan sharing praktik industri pertambangan.', detail: 'Pertemuan kolaborasi ini membahas peluang sinergi antara HMTP dan mitra industri dalam bentuk company visit, seminar teknis, serta penguatan wawasan kesiapan kerja mahasiswa. HMTP menekankan pentingnya hubungan profesional yang saling memberi nilai, terutama dalam pengembangan kompetensi keselamatan kerja dan pemahaman proses operasional. Rencana tindak lanjut mencakup penyusunan agenda komunikasi dan kebutuhan peserta agar kegiatan berjalan terukur.', icon: 'handshake' },
      { slug: 'mining-competition-event', category: 'Event', author: 'Panitia Event HMTP', date: '12 Mei 2026', title: 'HMTP Mining Competition 2026 Resmi Dibuka', summary: 'Ajang kompetisi internal-eksternal untuk mengasah kemampuan analisis, perencanaan, dan kerja tim mahasiswa pertambangan.', detail: 'HMTP Mining Competition 2026 dirancang sebagai ruang uji kemampuan teknis dan strategi bagi peserta. Kompetisi mencakup studi kasus, pemaparan solusi, serta penilaian aspek keselamatan dan keberlanjutan. Panitia membuka pendaftaran melalui kanal resmi HMTP dan menyiapkan sesi teknikal meeting agar peserta memahami mekanisme lomba secara jelas. Kegiatan ini diharapkan menumbuhkan budaya belajar kompetitif yang sehat.', icon: 'trophy' },
      { slug: 'prestasi-delegasi-tambang', category: 'Prestasi', author: 'Departemen Akademik HMTP', date: '18 Mei 2026', title: 'Delegasi HMTP Raih Apresiasi pada Forum Inovasi Tambang', summary: 'Tim delegasi HMTP menghadirkan gagasan efisiensi operasional dan keselamatan kerja dalam forum inovasi mahasiswa.', detail: 'Pencapaian ini merupakan hasil persiapan terstruktur melalui riset pendahuluan, diskusi pembimbingan, dan simulasi presentasi. Delegasi HMTP mengangkat topik yang relevan dengan kebutuhan industri, termasuk pengelolaan risiko dan optimalisasi proses. HMTP mengapresiasi kerja tim serta dukungan anggota yang terlibat dalam proses persiapan. Prestasi ini diharapkan memotivasi anggota lain untuk aktif pada ajang akademik dan inovasi.', icon: 'award' },
      { slug: 'humas-media-briefing', category: 'Humas', author: 'Departemen Humas HMTP', date: '22 Mei 2026', title: 'Media Briefing dan Perkuatan Identitas Komunikasi HMTP', summary: 'Humas HMTP menyusun panduan komunikasi, alur publikasi, dan standar visual untuk memperkuat citra organisasi.', detail: 'Kegiatan media briefing membahas tata kelola informasi kegiatan, koordinasi dokumentasi, serta konsistensi pesan publik HMTP. Tim humas menekankan pentingnya akurasi, etika publikasi, dan kecepatan respons pada kanal resmi. Panduan ini juga mendukung kolaborasi antar departemen agar setiap program kerja terdokumentasi dengan baik dan mudah diakses anggota maupun publik.', icon: 'megaphone' },
      { slug: 'rapat-koordinasi-internal', category: 'Internal', author: 'Sekretariat HMTP', date: '28 Mei 2026', title: 'Rapat Koordinasi Internal: Evaluasi Program Kerja', summary: 'BPH dan departemen mengevaluasi progres program, kebutuhan sumber daya, dan prioritas agenda HMTP periode berjalan.', detail: 'Rapat koordinasi internal difokuskan pada evaluasi capaian, kendala pelaksanaan, dan strategi percepatan program kerja. Setiap departemen menyampaikan laporan singkat beserta rencana perbaikan. Forum ini menghasilkan kesepakatan tindak lanjut, pembagian tanggung jawab, dan jadwal pemantauan progres. HMTP menjadikan evaluasi rutin sebagai bagian dari tata kelola organisasi yang transparan dan adaptif.', icon: 'users-round' },
      { slug: 'kajian-k3-pertambangan', category: 'Kajian', author: 'Divisi Kajian HMTP', date: '3 Juni 2026', title: 'Kajian K3: Budaya Keselamatan pada Aktivitas Pertambangan', summary: 'Artikel kajian mengenai pentingnya identifikasi bahaya, prosedur kerja aman, dan peran mahasiswa dalam budaya K3.', detail: 'Keselamatan dan kesehatan kerja (K3) merupakan fondasi penting dalam setiap aktivitas pertambangan. Kajian ini menyoroti perlunya pemahaman risiko, kepatuhan terhadap prosedur, serta komunikasi yang efektif di lingkungan kerja. Bagi mahasiswa, budaya K3 bukan hanya materi teknis, tetapi sikap profesional yang harus dibangun sejak dini. HMTP mendorong anggota untuk mengintegrasikan prinsip keselamatan dalam kegiatan akademik, organisasi, dan simulasi lapangan.', icon: 'hard-hat' },
      { slug: 'workshop-surpac-minescape', category: 'Event', author: 'Departemen Akademik HMTP', date: '10 Juni 2026', title: 'Workshop Modeling Surpac & MineScape', summary: 'Pelatihan pengenalan pemodelan tambang untuk mendukung pemahaman perencanaan, visualisasi data, dan alur kerja teknis.', detail: 'Workshop ini memberikan gambaran praktik dasar penggunaan perangkat lunak pemodelan tambang dalam konteks perencanaan. Peserta diperkenalkan pada alur data, antarmuka, dan contoh penerapan yang relevan dengan kebutuhan pembelajaran. Sesi dirancang interaktif agar peserta dapat memahami hubungan antara data geologi, desain, dan pertimbangan operasional. HMTP menyiapkan modul pendamping sebagai bahan tindak lanjut.', icon: 'cpu' },
      { slug: 'eksternal-company-visit', category: 'Eksternal', author: 'Divisi Hubungan Eksternal', date: '16 Juni 2026', title: 'Company Visit: Belajar Langsung dari Praktik Industri', summary: 'Kunjungan ke mitra industri untuk memahami alur operasional, standar K3, dan kompetensi yang dibutuhkan di dunia kerja.', detail: 'Company visit memberi peserta pengalaman observasi langsung terhadap proses dan budaya kerja profesional. Selain memahami aspek teknis, peserta juga memperoleh wawasan tentang peran komunikasi, disiplin prosedur, dan kolaborasi tim. HMTP memastikan kegiatan diawali dengan briefing keselamatan dan tujuan pembelajaran yang jelas. Hasil kunjungan dirangkum sebagai bahan refleksi dan rekomendasi program akademik berikutnya.', icon: 'factory' },
      { slug: 'prestasi-riset-mahasiswa', category: 'Prestasi', author: 'Tim Redaksi HMTP', date: '22 Juni 2026', title: 'Anggota HMTP Presentasikan Riset Mahasiswa Bidang Geoteknik', summary: 'Presentasi riset mahasiswa mendapat respons positif atas pendekatan analisis data dan relevansi terhadap praktik geoteknik.', detail: 'Riset yang dipresentasikan membahas pendekatan analitis terhadap data geoteknik dengan penekanan pada ketelitian dan interpretasi yang bertanggung jawab. Forum diskusi memberikan masukan berharga terkait metode, penyajian data, dan keterkaitan dengan keselamatan lereng. HMTP memandang kegiatan ini sebagai bagian dari pembinaan atmosfer akademik yang mendorong rasa ingin tahu, kerja ilmiah, dan komunikasi teknis yang baik.', icon: 'book-open-check' },
      { slug: 'internal-open-recruitment', category: 'Internal', author: 'BPH HMTP', date: '28 Juni 2026', title: 'Open Recruitment Kepanitiaan Program Unggulan', summary: 'HMTP membuka kesempatan bagi anggota untuk terlibat sebagai panitia dalam program unggulan periode berjalan.', detail: 'Open recruitment ini bertujuan memperluas partisipasi anggota sekaligus membuka ruang belajar manajemen kegiatan. Calon panitia dapat memilih peran sesuai minat, seperti acara, humas, perlengkapan, atau dokumentasi. HMTP menekankan komitmen, komunikasi, dan tanggung jawab sebagai nilai utama dalam kepanitiaan. Informasi pendaftaran, linimasa, dan ketentuan diumumkan melalui kanal resmi himpunan.', icon: 'clipboard-list' }
    ],
    get updateCategories() {
      return ['Semua', 'Departemen PSDM', 'Departemen Humas', 'Departemen Kominfo', 'Departemen Kewirausahaan', 'Departemen Keagamaan'];
    },

      


    get filteredUpdates() {
      var self = this;
      if (!self.updateCategory || self.updateCategory === 'Semua') return self.updates;
      return self.updates.filter(function (u) { return (u.category || u.tag) === self.updateCategory; });
    },
    categoryBadgeClass: function (cat) {
      var map = {
        'Departemen PSDM': 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
        'Departemen Humas': 'border-pink-400/25 bg-pink-500/10 text-pink-300',
        'Departemen Kominfo': 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
        'Departemen Kewirausahaan': 'border-amber-400/25 bg-amber-500/10 text-amber-300',
        'Departemen Keagamaan': 'border-violet-400/25 bg-violet-500/10 text-violet-300',
        Eksternal: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
        Event: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
        Prestasi: 'border-mining/30 bg-mining/10 text-miningSoft',
        Humas: 'border-pink-400/25 bg-pink-500/10 text-pink-300',
        Internal: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
        Kajian: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
      };
      return map[cat] || 'border-mining/25 bg-mining/10 text-miningSoft';
    },
    setUpdateCategory: function (cat) {
      this.updateCategory = cat;
      this.updatesShown = 4;
      this.readingUpdate = null;
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    loadMoreUpdates: function () {
      this.updatesShown += 3;
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    openArticle: function (item) {
      if (!item) return;
      this.readingUpdate = item;
      this.activeUpdate = null;
      this.navigate('updates');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    closeArticle: function () {
      this.readingUpdate = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    articleBody: function (item) {
      if (!item) return [];
      var body = [];
      if (item.detail) body.push(item.detail);
      else if (item.summary) body.push(item.summary);
      if (item.category === 'Prestasi') body.push('HMTP terus mendorong budaya apresiasi dan pembinaan anggota agar capaian akademik maupun non-akademik dapat berkelanjutan.');
      if (item.category === 'Kajian') body.push('Pembaca diharapkan dapat menjadikan kajian ini sebagai pemantik diskusi yang konstruktif di lingkungan organisasi dan akademik.');
      if (item.category === 'Eksternal' || item.category === 'Humas') body.push('Informasi lanjutan terkait agenda dan kolaborasi akan diumumkan melalui kanal komunikasi resmi HMTP PEP Bandung.');
      if (item.category === 'Event' || item.category === 'Internal') body.push('Anggota yang berminat terlibat dapat memantau pengumuman teknis dan mengikuti arahan koordinator kegiatan.');
      if (body.filter(Boolean).length === 0) body.push(item.title || '');
      return body.filter(Boolean);
    },
    relatedUpdates: function (item) {
      if (!item) return [];
      var cat = item.category || item.tag;
      var rel = this.updates.filter(function (u) { return u.slug !== item.slug && (u.category || u.tag) === cat; }).slice(0, 3);
      if (rel.length < 3) {
        var extra = this.updates.filter(function (u) { return u.slug !== item.slug && rel.indexOf(u) === -1; });
        rel = rel.concat(extra).slice(0, 3);
      }
      return rel;
    },
    shareUrl: function (platform, item) {
      var url = encodeURIComponent(window.location.href);
      var text = encodeURIComponent((item && item.title ? item.title : 'Update HMTP PEP Bandung') + ' - HMTP PEP Bandung');
      if (platform === 'facebook') return 'https://www.facebook.com/sharer/sharer.php?u=' + url;
      if (platform === 'x') return 'https://twitter.com/intent/tweet?url=' + url + '&text=' + text;
      if (platform === 'whatsapp') return 'https://wa.me/?text=' + text + '%20' + url;
      if (platform === 'telegram') return 'https://t.me/share/url?url=' + url + '&text=' + text;
      if (platform === 'linkedin') return 'https://www.linkedin.com/sharing/share-offsite/?url=' + url;
      return '#';
    },
    events: [
      { title: 'Mining Talk Series', desc: 'Diskusi teknis bersama praktisi dan alumni pertambangan.', time: 'Bulanan', icon: 'mic' },
      { title: 'Pelatihan K3 & Operasional', desc: 'Penguatan budaya keselamatan dan dasar operasional tambang.', time: 'Per Semester', icon: 'shield-check' },
      { title: 'Kunjungan Industri', desc: 'Eksposur lapangan ke praktik pertambangan profesional.', time: 'Terjadwal', icon: 'factory' },
      { title: 'Pengabdian & Aksi Sosial', desc: 'Kontribusi mahasiswa kepada masyarakat sekitar.', time: 'Insidental', icon: 'heart-handshake' }
    ],
    gallery: [
      { title: 'Kegiatan Lapangan', note: 'Dokumentasi kunjungan dan observasi.', icon: 'pickaxe' },
      { title: 'Seminar & Workshop', note: 'Sesi pengembangan kompetensi.', icon: 'presentation' },
      { title: 'Rapat Kerja', note: 'Perencanaan program organisasi.', icon: 'users-round' },
      { title: 'Kolaborasi Industri', note: 'Jejaring dengan praktisi.', icon: 'building-2' },
      { title: 'Aksi Sosial', note: 'Kontribusi ke masyarakat.', icon: 'hand-heart' },
      { title: 'Kebersamaan HMTP', note: 'Internal bonding dan kaderisasi.', icon: 'camera' }
    ],
    contacts: [
      { label: 'Alamat Kampus', value: 'Politeknik Energi dan Pertambangan (PEP) Bandung, Jawa Barat', icon: 'map-pin' },
      { label: 'Email Resmi', value: 'hmtp.pepb@gmail.com', icon: 'mail', href: 'mailto:hmtp.pepb@gmail.com' },
      { label: 'Instagram HMTP', value: '@hmtp.pepb', icon: 'instagram', href: 'https://www.instagram.com/hmtp_pepb' },
      { label: 'Jam Respons', value: 'Senin–Jumat, 09.00–16.00 WIB', icon: 'clock' }
    ],
    openUpdate: function (item) {
      this.activeUpdate = item;
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
      setTimeout(function () {
        var el = document.querySelector('[x-show="activeUpdate"]');
        if (el && !el.hasAttribute('x-cloak')) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    },
    openEvent: function (ev) {
      this.selectedEvent = ev;
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    closeEvent: function () {
      this.selectedEvent = null;
    },
    homeSearch: function () {
      var q = (this.searchQuery || '').trim();
      if (!q) {
        this.searchNotice = 'Masukkan kata kunci untuk mencari berita atau modul.';
      } else {
        this.searchNotice = 'Pencarian "' + q + '" (demo front-end). Menampilkan hasil terkait di halaman Updates.';
      }
      var self = this;
      this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
    },
    scrollEvents: function (dir) {
      var el = this.$refs.eventTrack;
      if (!el) return;
      el.scrollBy({ left: dir * 340, behavior: 'smooth' });
    },
    submitContact: async function () {
      const scriptURL = 'https://script.google.com/macros/s/AKfycbw2nXSvy8sz61KJUDrjPclxPusfTx-7Pasmb4rwugqBPouUt3PwNUItLTAMAileGmK18Q/exec';

      if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
        alert("Mohon lengkapi Nama, Email, dan Pesan.");
        return;
      }

      this.submitting = true;
      var self = this;

      try {
        await fetch(scriptURL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nama: this.contactForm.name,
            email: this.contactForm.email,
            subjek: this.contactForm.subject,
            pesan: this.contactForm.message
          })
        });

        this.submitted = true;
        this.contactForm = { name: '', email: '', subject: '', message: '' };
      } catch (error) {
        alert("Gagal mengirim pesan. Silakan coba lagi.");
        console.error("Error:", error);
      } finally {
        this.submitting = false;
        this.$nextTick(function () { if (window.lucide) window.lucide.createIcons(); });
      }
    },
    
    isActive: function (item) {
      if (!item) return false;
      if (this.current === item.route) return true;
      if (item.route === 'sejarah' && this.current.indexOf('sejarah/') === 0) return true;
      if (item.route === 'program-kerja' && this.current.indexOf('program-kerja/') === 0) return true;
      if (item.children) {
        return item.children.some(function (c) { return c.route === this.current || (c.route === 'sejarah' && this.current.indexOf('sejarah/') === 0); }, this);
      }
      return false;
    },
    currentCabinet: function () {
      var self = this;
      var found = null;
      (this.previousCabinets || []).forEach(function (c) {
        if ('sejarah/' + c.slug === self.current) found = c;
      });
      return found;
    },
    deptSlug: function (name) {
      return (name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    },
    currentWorkDept: function () {
      var self = this;
      var found = null;
      (this.workPrograms || []).forEach(function (d) {
        if ('program-kerja/' + self.deptSlug(d.name) === self.current) found = d;
      });
      return found;
    },
    workDeptCounts: function (dept) {
      var divisions = (dept && dept.divisions) || [];
      var programs = (dept && dept.programs) || [];
      var total = programs.length;
      divisions.forEach(function (dv) { total += ((dv && dv.programs) || []).length; });
      return { divisions: divisions.length, programs: total };
    },
    get knownRoutes() {
      var routes = ['tentang', 'struktur', 'kegiatan', 'galeri'];
      this.navItems.forEach(function (item) {
        if (item.route) routes.push(item.route);
        if (item.children) item.children.forEach(function (c) { if (c.route) routes.push(c.route); });
      });
      (this.previousCabinets || []).forEach(function (c) { if (c.slug) routes.push('sejarah/' + c.slug); });
      var self = this;
      (this.workPrograms || []).forEach(function (d) { var slug = self.deptSlug(d.name); if (slug) routes.push('program-kerja/' + slug); });
      return routes.filter(function (v, i, a) { return a.indexOf(v) === i; });
    },
    init: function () {
      var self = this;
      var sheetUrl = 'https://docs.google.com/spreadsheets/d/1L41TT5_ZSSVtQJn8llDflaHR4N3x_CW-fqxRmmi2P3M/export?format=csv';

      fetch(sheetUrl)
        .then(function (res) { return res.text(); })
        .then(function (csv) {
          var rows = self.parseCsv(csv);
          if (rows && rows.length) {
            var validRows = rows.filter(function (r) {
              return (r.title || r.judul || '').toString().trim() !== '';
            });

            if (validRows.length) {
              var draftStatuses = ['draft', 'draf', 'non-publish', 'nonpublish', 'private', 'hidden', '0'];
              var publishedRows = rows.filter(function (r) {
                if ((r.title || r.judul || '').toString().trim() === '') return false;
                var st = (r.status || '').toString().trim().toLowerCase();
                return draftStatuses.indexOf(st) === -1;
              });
              var sourceRows = publishedRows.length ? publishedRows : validRows;
self.updates = sourceRows.map(function (r) {
                function formatImageUrl(url) {
                  var raw = String(url || '').trim();
                  if (!raw) return '';
                  var match = raw.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
                  if (match && match[1]) {
                    return 'https://lh3.googleusercontent.com/d/' + match[1];
                  }
                  match = raw.match(/\/d\/([a-zA-Z0-9_-]{25,})/);
                  if (match && match[1]) {
                    return 'https://lh3.googleusercontent.com/d/' + match[1];
                  }
                  match = raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
                  if (match && match[1]) {
                    return 'https://lh3.googleusercontent.com/d/' + match[1];
                  }
                  match = raw.match(/^([a-zA-Z0-9_-]{25,})$/);
                  if (match && match[1]) {
                    return 'https://lh3.googleusercontent.com/d/' + match[1];
                  }
                  if (raw.indexOf('lh3.googleusercontent.com') !== -1) return raw;
                  if (raw.indexOf('http') === 0 && /\.(jpe?g|png|webp|gif)(\?|$)/i.test(raw)) return raw;
                  return '';
                }
                return {
                  slug: r.slug || r.title || r.judul,
                  category: r.category || r.kategori || r.tag || 'Umum',
                  author: r.author || r.penulis || 'Tim Redaksi HMTP',
                  date: r.date || r.tanggal || '',
                  title: r.title || r.judul || '',
                  summary: r.summary || r.ringkasan || r.excerpt || r['ringkasan artikel'] || '',
                  detail: r.detail || r.konten || r.body || r.isi || r.content || r['isi cerita'] || r['isi artikel'] || r.isi_cerita || r.isiCerita || '',
                  icon: r.icon || r.ikon || '',
                  showOnHome: r.tampilkan_beranda || r.beranda || r.featured || '',
                  image: formatImageUrl(r.foto_url || r.image || r.gambar)
                };
              }).reverse();
// Ambil data untuk bagian "Kegiatan & Artikel" di halaman Beranda (maksimal 3 kartu)
          var featuredRows = self.updates.filter(function (u) {
            var flag = String(u.showOnHome || '').toLowerCase().trim();
            return flag === 'ya' || flag === 'beranda' || flag === 'true';
          });

          var homeSource = featuredRows.length ? featuredRows.slice(0, 3) : self.updates.slice(0, 3);

          self.latestArticles = homeSource.map(function (u) {
            return {
              badge: u.category || 'Update',
              title: u.title || '',
              excerpt: u.summary || '',
              date: u.date || '',
              icon: u.icon || 'newspaper',
              image: u.image || ''
            };
          });



              self.$nextTick(function () {
                if (window.lucide) window.lucide.createIcons();
              });
            }
          }
        })
        .catch(function (err) {
          self.fetchError = 'Gagal memuat data dari Spreadsheet Google. Pastikan spreadsheet sudah dipublikasi ke web (File → Share → Publish to web). Detail: ' + err.message;
          console.error('Gagal memuat data dari Spreadsheet:', err);
        });

      function applyRoute() {
        var hash = window.location.hash || '#/beranda';
        var route = hash.replace(/^#\/?/, '').split(/[?#]/)[0].trim().toLowerCase();
        if (!route) route = 'beranda';
        self.current = route;
        self.mobileOpen = false;
        self.submitted = false;
        self.readingUpdate = null;
        if (self.selectedEvent) self.selectedEvent = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        self.$nextTick(function () {
          if (window.lucide) window.lucide.createIcons();
        });
      }
      if (!window.location.hash) {
        history.replaceState(null, '', '#/beranda');
      }
      window.addEventListener('hashchange', applyRoute);
      applyRoute();
      this.$nextTick(function () {
        if (window.lucide) window.lucide.createIcons();
      });
    },
    parseCsv: function (csv) {
      var lines = csv.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
      if (lines.length < 2) return null;
      var headers = this.parseCsvLine(lines[0]).map(function (h) { return h.trim().replace(/^"|"$/g, ''); });
      var result = [];
      for (var i = 1; i < lines.length; i++) {
        var cols = this.parseCsvLine(lines[i]).map(function (c) { return c.trim().replace(/^"|"$/g, ''); });
        var obj = {};
        headers.forEach(function (h, idx) { obj[h] = cols[idx] || ''; });
        result.push(obj);
      }
      return result;
    },
    parseCsvLine: function (line) {
      var fields = [];
      var current = '';
      var inQuotes = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (inQuotes) {
          if (ch === '"') {
            if (i + 1 < line.length && line[i + 1] === '"') { current += '"'; i++; }
            else inQuotes = false;
          } else current += ch;
        } else if (ch === '"') inQuotes = true;
        else if (ch === ',') { fields.push(current); current = ''; }
        else current += ch;
      }
      fields.push(current);
      return fields;
    },
    navigate: function (route) {
      if (!route) route = 'beranda';
      if (this.current === route && window.location.hash === '#/' + route) return;
      window.location.hash = '#/' + route;
    }
  };
}
