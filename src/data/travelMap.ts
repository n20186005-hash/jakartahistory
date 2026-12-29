export function travelMap(en: boolean) {
  const t = (id:string, english:string) => en ? english : id
  const link = (id:string, english = id) => en ? '/en/'+english+'/' : '/'+id+'/'
  const stop = (name:string, minutes:string, id:string, english:string, url='') =>
    ({ name, minutes, detail:t(id,english), url })
  const square = link('taman-fatahillah','fatahillah-square')
  return {
    title:t('Peta wisata Jakarta dari Kota Tua | 5 rute dan waktu tempuh','Jakarta travel map from Kota Tua | 5 routes and travel times'),
    heading:t('Dari Kota Tua, pilih satu dari lima rute','Five routes from Jakarta’s Old Town'),
    description:t('Pilih jalan kaki di Kota Tua atau naik KRL ke selatan. Bandingkan waktu pulang pergi, tiket museum dan rute keluarga di peta Jakarta.','Pick a Kota Tua walk or take the train south. Compare return times, museum tickets and family stops on this Jakarta travel map.'),
    lead:t('Punya satu pagi? Telusuri balai kota lama, ikuti kanal ke pelabuhan atau ajak anak mencari tokoh wayang. Sisihkan hari lain untuk kebun di Bogor atau kampung Betawi di Jakarta Selatan.','One morning free? Explore the old town hall, trace the canal towards the harbour or hunt for puppet characters with the kids. Save another day for the gardens in Bogor or a Betawi village in South Jakarta.'),
    routes:[
      {color:'#983821',name:t('Sejarah','History'),area:'Kota Tua',hours:'3–4',
       intro:t('Dari stasiun ke balai kota lama, lihat bagaimana uang dan kekuasaan membentuk Batavia. Cek jadwal kedua museum sebelum membeli tiket terpisah.','Walk from the station to the old town hall to see how money and power shaped Batavia. Check both museums’ hours before buying separate tickets.'),
       stops:[
         stop('Museum Bank Indonesia','40–55','Pagi, jalan 5–10 menit dari Stasiun Jakarta Kota. Cek syarat masuk di loket lalu bandingkan motif uang lama.','Walk 5–10 minutes from Jakarta Kota station in the morning. Check entry terms at the desk and compare designs on old banknotes.',link('museum-bank-indonesia')),
         stop('Museum Sejarah Jakarta','60–75','Jalan ke utara 5–10 menit menjelang siang. Beli tiket museum dan cari petunjuk fungsi gedung sebelum menjadi museum.','Walk north for 5–10 minutes in late morning. Buy museum admission and look for clues to the building’s civic past.',en?'/en/':'/'),
         stop('Taman Fatahillah','15–25','Keluar ke lapangan dalam 1–3 menit. Lihat fasad dari jauh sebelum makan siang. Biasanya gratis saat terbuka. Kembali ke stasiun 10–15 menit jalan kaki.','Step outside in 1–3 minutes for a wide view of the façade before lunch. Usually free when accessible. Walk back to the station in 10–15 minutes.',square)
       ]},
      {color:'#186041',name:t('Ekologi','Ecology'),area:'Bogor',hours:'7–9',
       intro:t('Berangkat pagi dengan KRL Jakarta Kota–Bogor. Tiap arah siapkan 90–120 menit termasuk menunggu, lalu 15–35 menit naik taksi antara stasiun dan Kebun Raya. Cek tiket kebun dan pintu aktif sebelum naik kereta. Sisakan waktu makan serta jalan keluar.','Take a morning Jakarta Kota–Bogor train. Budget 90–120 minutes each way including the wait, plus 15–35 minutes by taxi between Bogor station and the gardens each way. Check garden tickets and open gates before boarding. Allow lunch and a walk back to the gate.'),
       stops:[
         stop('Kolam Gunting','20–30','Pagi, ikuti papan arah dari gerbang sekitar 10–20 menit. Amati pantulan tajuk dari tepi jalan setelah masuk dengan tiket kebun.','Follow signs for 10–20 minutes from the gate in the morning. With garden admission, study reflected tree crowns from the path.'),
         stop('Taman Akuatik','25–35','Jalan 15–30 menit menjelang siang di dalam kebun. Bandingkan bentuk daun terapung dari jalur yang dibuka untuk pemegang tiket.','Walk 15–30 minutes in late morning inside the ticketed gardens. Compare floating leaves from open paths.'),
         stop('Taman Meksiko','20–30','Jalan 5–15 menit sebelum makan siang, masih di area bertiket. Cari perbedaan agave dan kaktus. Saat terdengar guntur, cari bangunan tertutup.','Walk 5–15 minutes before lunch within the same ticketed area. Compare agaves and cacti. Seek an enclosed building if thunder starts.')
       ]},
      {color:'#165989',name:t('Pesisir','Coast'),area:'Sunda Kelapa',hours:'3–4',
       intro:t('Ikuti aliran perdagangan ke utara. Pastikan akses pelabuhan sebelum memesan mobil. Bila akses ditutup, gunakan sisa waktu di kanal.','Follow the old trade corridor north. Check port access before ordering a car. If entry is restricted, spend the spare time by the canal.'),
       stops:[
         stop('Kali Besar','20–30','Pagi, jalan 5–10 menit ke barat dari lapangan. Cari bayangan gudang di air dari jalur umum tanpa tiket.','Walk west from the square for 5–10 minutes in morning light. Look for warehouse reflections from the free public path.',link('kali-besar')),
         stop('Jembatan Kota Intan','15–20','Jalan 10–20 menit ke utara sebelum ramai. Lihat mekanisme jembatan dari jalan umum gratis. Jangan andalkan bisa menyeberang.','Walk north for 10–20 minutes before crowds build. View the lifting gear from the free public roadside. Plan without crossing the bridge.',link('jembatan-kota-intan','kota-intan-bridge')),
         stop('Sunda Kelapa','30–45','Naik taksi 10–25 menit menjelang siang. Tanyakan izin dan tarif di gerbang. Hindari truk, tepi dermaga dan kapal. Siapkan 20–40 menit naik taksi kembali ke Kota Tua.','Take a 10–25 minute taxi ride in late morning. Ask about permission and fees at the gate. Stay clear of trucks, quay edges and boats. Allow 20–40 minutes by taxi back to Kota Tua.',link('sunda-kelapa'))
       ]},
      {color:'#69418a',name:t('Keluarga','Families'),area:'Taman Fatahillah',hours:'2–3',
       intro:t('Ajak anak memilih satu bentuk untuk dicari di dua museum. Periksa jam dan tiket masing-masing. Bila lelah, akhiri setelah istirahat di lapangan.','Let children pick a shape to spot in two museums. Check hours and tickets separately. Finish at the square if everyone needs a break.'),
       stops:[
         stop('Museum Wayang','30–45','Mulai pagi di sisi barat lapangan, 2–5 menit jalan kaki dari museum sejarah. Cek tiket di pintu dan cari siluet wayang yang paling khas.','Start on the west side of the square in the morning, a 2–5 minute walk from the history museum. Check admission at the door and pick a distinctive puppet silhouette.',link('museum-wayang')),
         stop('Taman Fatahillah','15–20','Jalan 1–3 menit untuk minum menjelang siang. Akses umum biasanya gratis. Tunggu jauh dari lintasan sepeda.','Walk 1–3 minutes for a late morning water break. Public access is usually free. Meet away from bicycle traffic.',square),
         stop('Museum Seni Rupa dan Keramik','30–45','Jalan 3–8 menit ke timur sebelum makan siang. Periksa tiket tersendiri dan cari motif yang sama pada keramik. Kembali ke lapangan dalam 3–8 menit.','Walk east for 3–8 minutes before lunch. Check separate admission and find the same shape on ceramics. Allow 3–8 minutes back to the square.',link('museum-keramik','museum-of-ceramics'))
       ]},
      {color:'#815100',name:t('Kampung','Village'),area:'Setu Babakan',hours:'5–7',
       intro:t('Nikmati suasana kampung di tengah Jakarta Selatan. Tiap arah anggarkan 55–85 menit termasuk menunggu KRL Jakarta Kota–Universitas Pancasila dan tambahan 15–30 menit naik mobil ke atau dari kawasan. Cek agenda seni sebelum berangkat.','Explore village traditions within South Jakarta. Each way allow 55–85 minutes including the wait on the Jakarta Kota–Universitas Pancasila rail journey plus 15–30 minutes by car between station and village. Check the arts calendar before leaving.'),
       stops:[
         stop('Museum Betawi','30–45','Mulai pagi di Zona A. Tanyakan registrasi dan tarif terbaru di meja masuk. Cari peralatan rumah tangga Betawi.','Start in Zone A in the morning. Ask at reception about registration and current fees. Look for Betawi household utensils.'),
         stop('Amfiteater Zona A','15–25','Jalan 3–8 menit menjelang siang. Lihat panggung dari area publik. Tanyakan akses dan tiket acara bila ada pertunjukan.','Walk 3–8 minutes in late morning. View the stage from public space. Ask about admission and tickets if a performance is scheduled.'),
         stop('Setu Babakan','30–45','Jalan 5–15 menit melalui akses danau yang dibuka menjelang makan siang. Cek biaya kegiatan di tempat. Jauhi tepian licin dan minta izin sebelum memotret warga.','Follow an open lakeside access path for 5–15 minutes around lunchtime. Check activity fees locally. Avoid slippery banks and ask before photographing residents.')
       ]}
    ],
    faq:[
      [t('Apakah tiket museum berlaku untuk lapangan?','Do I need a museum ticket for the square?'),t('Tidak. Museum punya tiket dan jam sendiri. Taman Fatahillah biasanya gratis, tetapi acara atau pembatasan kawasan dapat mengubah akses meski museum buka.','No. The museum has its own admission and hours. Taman Fatahillah is usually free, though events or area restrictions can affect access even while the museum is open.')],
      [t('Hanya punya 90 menit?','Only have 90 minutes?'),t('Mulai di pintu museum sejarah. Pilih satu ruang lalu lihat gedung dari lapangan. Bila antre panjang, langsung ke Kali Besar.','Start at the history museum door. Pick one gallery and view the building from the square. If the queue is long, go straight to Kali Besar.')],
      [t('Bisakah ke Bogor dan Setu Babakan sekaligus?','Can I combine Bogor and Setu Babakan?'),t('Pilih satu saja. Keduanya di jalur selatan, tetapi perjalanan dari stasiun dan jam masuk terakhir menyita waktu.','Choose one. Both are on the southern rail corridor, but station transfers and last admissions leave little margin.')],
      [t('Bagaimana jika hujan bersama anak?','What works with children in the rain?'),t('Pilih satu museum yang sudah dipastikan buka. Tunggu di dalam sampai aman menyeberang dan lewati dermaga.','Choose one museum confirmed open. Wait indoors until crossing is safe and skip the quayside.')]
    ]
  }
}
