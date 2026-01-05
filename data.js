const diseases = [
    {
        id: 'dbd',
        name: 'Demam Berdarah Dengue (DBD)',
        description: 'Penyakit menular yang disebabkan oleh virus dengue yang dibawa oleh nyamuk Aedes aegypti.',
        solution: 'Segera ke rumah sakit untuk cek darah (trombosit), perbanyak minum air putih/elektrolit, istirahat total.',
        symptoms: ['s01', 's02', 's03', 's04', 's05', 's06']
    },
    {
        id: 'malaria',
        name: 'Malaria',
        description: 'Penyakit serius yang disebarkan oleh gigitan nyamuk Anopheles yang terinfeksi parasit.',
        solution: 'Segera periksa ke dokter untuk tes darah mikroskopis. Pengobatan menggunakan obat antimalaria (ACT).',
        symptoms: ['s01', 's07', 's08', 's04', 's09', 's10']
    },
    {
        id: 'tifus',
        name: 'Tifus (Demam Tifoid)',
        description: 'Penyakit akut yang disebabkan oleh bakteri Salmonella typhi, biasanya melalui makanan/air terkontaminasi.',
        solution: 'Perlu antibiotik dari dokter. Istirahat total, diet lunak rendah serat, jaga kebersihan.',
        symptoms: ['s11', 's12', 's04', 's13', 's14', 's01']
    },
    {
        id: 'chikungunya',
        name: 'Chikungunya',
        description: 'Penyakit virus yang ditularkan oleh nyamuk, menyebabkan demam mendadak dan nyeri sendi parah.',
        solution: 'Istirahat cukup, minum banyak cairan, obat pereda nyeri. Nyeri sendi bisa bertahan lama.',
        symptoms: ['s01', 's15', 's03', 's16', 's05']
    },
    {
        id: 'leptospirosis',
        name: 'Leptospirosis',
        description: 'Penyakit bakteri yang menyebar melalui air seni hewan yang terinfeksi (tikus), sering saat banjir.',
        solution: 'Segera ke dokter, terutama jika ada riwayat kontak dengan air banjir. Butuh antibiotik segera.',
        symptoms: ['s01', 's04', 's17', 's18', 's19', 's05']
    },
    {
        id: 'hepatitis_a',
        name: 'Hepatitis A',
        description: 'Infeksi hati yang sangat menular yang disebabkan oleh virus hepatitis A.',
        solution: 'Istirahat, hindari alkohol, makan porsi kecil tapi sering. Vaksinasi adalah pencegahan terbaik.',
        symptoms: ['s01', 's05', 's14', 's20', 's21', 's13']
    },
    {
        id: 'filariasis',
        name: 'Filariasis (Kaki Gajah)',
        description: 'Penyakit parasit yang disebabkan oleh cacing mikroskopis dan ditularkan oleh nyamuk.',
        solution: 'Minum obat pencegahan massal (DEC dan Albendazole). Jaga kebersihan lingkungan.',
        symptoms: ['s22', 's23', 's24', 's01']
    },
    {
        id: 'disentri',
        name: 'Disentri',
        description: 'Infeksi usus yang menyebabkan diare berdarah.',
        solution: 'Rehidrasi (oralit), antibiotik jika disebabkan bakteri. Hindari obat antidiare sembarangan.',
        symptoms: ['s25', 's26', 's01', 's05', 's13']
    }
];

const symptoms = [
    { id: 's01', name: 'Demam Tinggi (>38°C)' },
    { id: 's02', name: 'Bintik Merah di Kulit' },
    { id: 's03', name: 'Nyeri Sendi / Otot' },
    { id: 's04', name: 'Sakit Kepala' },
    { id: 's05', name: 'Mual / Muntah' },
    { id: 's06', name: 'Pendarahan (Hidung/Gusi)' },
    { id: 's07', name: 'Menggigil' },
    { id: 's08', name: 'Berkeringat Banyak' },
    { id: 's09', name: 'Diare' },
    { id: 's10', name: 'Anemia / Pucat' },
    { id: 's11', name: 'Demam Naik Turun (Sore/Malam)' },
    { id: 's12', name: 'Lidah Kotor (Putih di Tengah)' },
    { id: 's13', name: 'Sakit Perut' },
    { id: 's14', name: 'Hilang Nafsu Makan' },
    { id: 's15', name: 'Nyeri Sendi Parah (Hingga Sulit Jalan)' },
    { id: 's16', name: 'Ruam Kulit' },
    { id: 's17', name: 'Nyeri Otot Betis' },
    { id: 's18', name: 'Mata Merah (Tanpa Kotoran)' },
    { id: 's19', name: 'Air Seni Sedikit / Keruh' },
    { id: 's20', name: 'Urin Berwarna Gelap (Seperti Teh)' },
    { id: 's21', name: 'Kulit / Mata Kuning (Jaundice)' },
    { id: 's22', name: 'Demam Berulang' },
    { id: 's23', name: 'Pembengkakan Kelenjar Getah Bening' },
    { id: 's24', name: 'Pembengkakan Tungkai / Lengan' },
    { id: 's25', name: 'Diare Berdarah / Berlendir' },
    { id: 's26', name: 'Kram Perut Hebat' }
];
