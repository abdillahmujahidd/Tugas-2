// Variables (let/const)
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const closeBtn = document.getElementById('closeBtn');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatbotMessages = document.getElementById('chatbotMessages');
const quickBtns = document.querySelectorAll('.quick-btn');

// Database jawaban chatbot - TEMA: Dunia Perkuliahan
const chatbotResponses = {
    // Pertanyaan Quick Button
    'bagaimana cara sukses kuliah?': 'Cara sukses kuliah: 1) Manajemen waktu yang baik - buat jadwal dan prioritas, 2) Aktif di kelas dan rajin bertanya, 3) Belajar konsisten bukan sistem kebut semalam, 4) Join organisasi untuk soft skill, 5) Bangun networking dengan dosen dan teman, 6) Jaga kesehatan fisik dan mental, 7) Fokus pada pemahaman bukan hanya nilai. Yang paling penting: nikmati prosesnya dan terus berkembang! 🎓✨',
    
    'apa manfaat ikut organisasi?': 'Manfaat ikut organisasi kampus sangat banyak: 1) Mengembangkan soft skills seperti leadership, komunikasi, dan teamwork, 2) Menambah networking dan relasi yang luas, 3) Meningkatkan kepercayaan diri dan public speaking, 4) Belajar manajemen waktu dan organisasi, 5) Mendapat pengalaman praktis di luar kelas, 6) Membangun CV yang menarik untuk karir, 7) Mendapat teman dan kenangan yang tak terlupakan. Organisasi adalah investasi untuk masa depan! 🏆💪',
    
    'bagaimana menghadapi ujian?': 'Tips menghadapi ujian: 1) Mulai belajar jauh-jauh hari, jangan tunggu H-1, 2) Buat catatan ringkas dan mind map, 3) Latihan soal-soal tahun lalu, 4) Belajar kelompok untuk diskusi, 5) Istirahat cukup malam sebelum ujian, 6) Sarapan sehat di hari ujian, 7) Datang lebih awal ke ruangan, 8) Baca soal dengan teliti, 9) Kerjakan yang mudah dulu, 10) Tetap tenang dan percaya diri. You got this! 📝💪',
    
    // Keyword-based responses - Akademik
    'kuliah': 'Kuliah adalah fase penting dalam hidup! Di sini kamu tidak hanya belajar teori akademik, tapi juga cara berpikir kritis, memecahkan masalah, dan mempersiapkan diri untuk karir. Manfaatkan setiap kesempatan untuk belajar dari dosen, teman, dan pengalaman. Jangan hanya fokus pada nilai, tapi pada pemahaman dan pengembangan diri. Masa kuliahmu adalah investasi terbaikmu! 📚🎓',
    
    'kampus': 'Kampus adalah rumah keduamu selama kuliah! Tempat ini bukan hanya untuk belajar di kelas, tapi juga untuk bersosialisasi, mengembangkan bakat, dan membangun koneksi. Manfaatkan fasilitas kampus seperti perpustakaan, lab, dan ruang diskusi. Ikuti seminar, workshop, dan kegiatan kampus lainnya. Jadilah mahasiswa yang aktif dan produktif! 🏫✨',
    
    'belajar': 'Metode belajar efektif: 1) Active learning - jangan hanya baca, tapi pahami dan praktikkan, 2) Pomodoro technique - belajar 25 menit, istirahat 5 menit, 3) Buat catatan dengan sistem Cornell atau mind mapping, 4) Mengajar orang lain untuk pemahaman lebih dalam, 5) Gunakan berbagai sumber belajar, 6) Review materi secara berkala. Temukan metode yang cocok untukmu! 📖',
    
    'tugas': 'Mengerjakan tugas kuliah: 1) Pahami instruksi dengan baik, 2) Kerjakan jauh-jauh hari, hindari deadline fighter, 3) Buat outline sebelum mulai, 4) Cari referensi yang kredibel, 5) Jangan plagiat, parafrase dengan baik, 6) Diskusi dengan teman jika butuh, 7) Review sebelum dikumpulkan, 8) Manfaatkan office hours dosen jika ada yang tidak paham. Kualitas lebih penting dari kuantitas! 📝',
    
    'ujian': 'Strategi menghadapi ujian: 1) Buat jadwal belajar yang realistis, 2) Identifikasi materi yang penting, 3) Pelajari dari berbagai sumber, 4) Latihan soal sangat penting, 5) Belajar kelompok untuk diskusi efektif, 6) Jangan begadang sebelum ujian, 7) Sarapan dan minum cukup, 8) Bawa perlengkapan lengkap, 9) Baca instruksi dengan teliti, 10) Manage waktu dengan baik saat ujian. Percaya pada persiapanmu! 📊',
    
    'ipk': 'IPK memang penting, tapi bukan segalanya! Tips menjaga IPK: 1) Konsisten belajar setiap hari, 2) Aktif di kelas dan mengerjakan tugas tepat waktu, 3) Pahami materi, bukan hanya menghafal, 4) Jangan malu bertanya pada dosen, 5) Review materi secara berkala. Tapi ingat, pengalaman, skill, dan networking juga sangat penting untuk karirmu kelak. Balance is key! 📈',
    
    'skripsi': 'Tips skripsi/TA: 1) Pilih topik yang kamu minati dan ada referensinya, 2) Cari dosen pembimbing yang supportive dan ahli di bidangnya, 3) Buat timeline yang realistis, 4) Rajin konsultasi dan open to feedback, 5) Baca banyak jurnal dan penelitian terkait, 6) Mulai dari outline yang jelas, 7) Tulis sedikit demi sedikit konsisten, 8) Jangan perfeksionis berlebihan, 9) Jaga kesehatan mental, 10) Ingat: semua orang bisa lulus! Kamu pasti bisa! 📄💪',
    
    'dosen': 'Dosen adalah mentor akademikmu! Tips berinteraksi dengan dosen: 1) Jangan takut bertanya di kelas, 2) Manfaatkan office hours untuk konsultasi, 3) Kirim email dengan sopan jika butuh bantuan, 4) Aktif dalam diskusi kelas, 5) Minta feedback untuk pengembangan diri, 6) Hormati waktu mereka, 7) Bangun relasi profesional yang baik. Dosen yang supportive bisa jadi mentor berharga untuk karirmu! 👨‍🏫',
    
    'semester': 'Setiap semester punya tantangan berbeda! Tips sukses semester: 1) Planning di awal: buat jadwal dan target, 2) Konsisten dari awal, jangan menunda, 3) Balance antara akademik dan kehidupan sosial, 4) Evaluasi progress secara berkala, 5) Jangan ragu minta bantuan jika kesulitan, 6) Rayakan pencapaian kecil, 7) Refleksi di akhir semester untuk improvement. Setiap semester adalah kesempatan untuk menjadi lebih baik! 📅',
    
    // Organisasi & Ekstrakurikuler
    'organisasi': 'Organisasi kampus adalah tempat terbaik untuk berkembang! Jenis-jenis organisasi: 1) BEM (Badan Eksekutif Mahasiswa) - untuk kepemimpinan mahasiswa, 2) Himpunan Jurusan - fokus akademik dan networking, 3) UKM (Unit Kegiatan Mahasiswa) - sesuai minat dan bakat, 4) Komunitas - based on interest dan hobby. Pilih yang sesuai passion-mu dan komit! Jangan join banyak organisasi tapi tidak fokus. 🏆',
    
    'bem': 'BEM (Badan Eksekutif Mahasiswa) adalah organisasi tertinggi mahasiswa yang memperjuangkan aspirasi mahasiswa. Di BEM kamu bisa belajar: leadership, advocacy, public policy, event management, dan networking luas. Cocok untuk kamu yang tertarik dengan leadership dan ingin membuat perubahan di kampus! 🎯',
    
    'ukm': 'UKM (Unit Kegiatan Mahasiswa) ada banyak jenis: olahraga, seni, rohani, keilmuan, dan lainnya. Di UKM kamu bisa: 1) Mengembangkan hobi dan passion, 2) Bertemu orang-orang satu minat, 3) Ikut kompetisi dan event, 4) Dapat prestasi non-akademik. Pilih UKM yang kamu suka dan nikmati prosesnya! 🎨⚽',
    
    'himpunan': 'Himpunan Mahasiswa Jurusan adalah organisasi untuk mahasiswa satu jurusan. Manfaatnya: 1) Networking dengan kakak tingkat dan alumni, 2) Kegiatan akademik seperti seminar dan workshop, 3) Study group dan peer learning, 4) Informasi lowongan magang/kerja, 5) Membangun solidaritas jurusan. Join himpunan jurusanmu! 📚',
    
    // Kehidupan Mahasiswa
    'mahasiswa': 'Menjadi mahasiswa adalah privilege! Yang harus kamu lakukan: 1) Belajar dengan serius tapi tetap enjoy, 2) Join organisasi atau komunitas, 3) Bangun networking yang luas, 4) Explore minat dan bakatmu, 5) Internship untuk pengalaman, 6) Develop soft skills dan hard skills, 7) Jaga kesehatan fisik dan mental, 8) Have fun dan buat kenangan indah. Masa kuliah tidak akan terulang! 🎓✨',
    
    'teman': 'Teman kuliah adalah aset berharga! Tips berteman di kampus: 1) Be friendly dan open minded, 2) Aktif dalam kelompok belajar, 3) Join organisasi untuk memperluas circle, 4) Support satu sama lain, 5) Jaga komunikasi yang baik, 6) Respect perbedaan, 7) Build meaningful relationships. Teman kuliahmu bisa jadi sahabat seumur hidup dan partner bisnis di masa depan! 👥',
    
    'kost': 'Kehidupan kost: 1) Pilih kost yang aman, nyaman, dan strategis, 2) Atur keuangan dengan baik, 3) Jaga kebersihan kamar, 4) Berteman baik dengan tetangga kost, 5) Masak sendiri untuk hemat, 6) Jaga keamanan barang berharga, 7) Respect peraturan kost. Kost adalah rumahmu, jaga dengan baik! 🏠',
    
    'uang': 'Manajemen keuangan mahasiswa: 1) Buat budget bulanan yang realistis, 2) Catat pengeluaran harian, 3) Prioritaskan kebutuhan vs keinginan, 4) Cari side hustle atau part time jika perlu, 5) Manfaatkan diskon mahasiswa, 6) Hindari hutang konsumtif, 7) Mulai menabung sedari dini, 8) Investasi pada skill dan knowledge. Financial literacy penting! 💰',
    
    // Persiapan Karir
    'magang': 'Magang/Internship sangat penting! Manfaatnya: 1) Pengalaman kerja real, 2) Networking dengan profesional, 3) Belajar culture industri, 4) Terapkan ilmu kuliah, 5) Build portfolio dan CV, 6) Kesempatan full-time setelah lulus, 7) Tahu bidang yang cocok. Mulai cari magang sejak semester 5-6! 💼',
    
    'cv': 'Tips membuat CV menarik: 1) Format clean dan profesional, 2) Cantumkan pengalaman organisasi dan magang, 3) Highlight achievements dan projects, 4) Sesuaikan dengan job yang dilamar, 5) Masukkan skills yang relevan, 6) Gunakan action verbs, 7) Proofread untuk typo, 8) Max 1-2 halaman. CV adalah first impression-mu! 📄',
    
    'interview': 'Tips interview kerja: 1) Research perusahaan sebelumnya, 2) Siapkan jawaban untuk common questions, 3) Latihan dengan teman, 4) Berpakaian profesional, 5) Datang 15 menit lebih awal, 6) Body language yang baik, 7) Tunjukkan antusiasme, 8) Siapkan pertanyaan untuk interviewer, 9) Follow up setelah interview. Confidence is key! 💼',
    
    // Kesehatan Mental
    'stress': 'Mengelola stress kuliah: 1) Identifikasi penyebab stress, 2) Time management yang baik, 3) Olahraga teratur untuk endorphin, 4) Cukup tidur 7-8 jam, 5) Makan makanan bergizi, 6) Me-time untuk hobi, 7) Curhat dengan teman atau keluarga, 8) Meditasi atau mindfulness, 9) Jangan ragu konseling jika perlu. Mental health is important! 🧘',
    
    'burnout': 'Menghadapi burnout: 1) Akui bahwa kamu butuh istirahat, 2) Take a break dari rutinitas, 3) Lakukan hal yang kamu suka, 4) Jangan compare dengan orang lain, 5) Set boundaries yang jelas, 6) Evaluasi prioritas, 7) Cari support system, 8) Konsultasi profesional jika perlu. It\'s okay to not be okay. Prioritaskan kesehatan mentalmu! 💚',
    
    // Motivasi
    'motivasi': 'Tetap semangat! Ingat tujuanmu kenapa kuliah. Setiap tantangan adalah kesempatan untuk berkembang. Kegagalan adalah bagian dari proses belajar. Jangan bandingkan prosesmu dengan orang lain. Fokus pada progressmu sendiri. Kamu sudah sampai sejauh ini, kamu pasti bisa lebih jauh lagi! Believe in yourself! 💪🌟',
    
    'lelah': 'Wajar kok merasa lelah! Kuliah memang menantang. Yang penting: 1) Rest is not lazy, istirahat itu penting, 2) Jangan terlalu keras pada diri sendiri, 3) Celebrate small wins, 4) Ingat why you started, 5) Take one day at a time, 6) Ask for help jika butuh. Kamu tidak sendiri, banyak yang merasakan hal yang sama. Keep going! 💪',
    
    // Sapaan
    'halo': 'Halo! Saya Campus Assistant, siap membantu kamu dengan informasi seputar dunia perkuliahan! Mau tanya tentang tips kuliah, organisasi, ujian, atau kehidupan mahasiswa? Silakan tanya apa saja! 😊🎓',
    'hai': 'Hai Mahasiswa! Senang bertemu denganmu! Ada yang bisa saya bantu seputar kuliah dan kehidupan kampus? Jangan ragu untuk bertanya ya! 👋',
    'hello': 'Hello! Welcome to Campus Assistant! Saya di sini untuk membantu kamu navigasi dunia perkuliahan. Apa yang ingin kamu ketahui hari ini? 🌟',
    
    // Ucapan terima kasih
    'terima kasih': 'Sama-sama! Senang bisa membantu. Semoga informasinya bermanfaat untuk perjalanan kuliahmu. Kalau ada pertanyaan lain, jangan ragu untuk bertanya ya! Semangat kuliah! 😊🎓',
    'makasih': 'Sama-sama! Good luck untuk kuliahnya! Ingat, kamu pasti bisa! Fighting! 💪✨',
    'thanks': 'You\'re welcome! Happy to help. Wishing you all the best in your academic journey! 🌟📚',
    
    // Identitas bot
    'siapa': 'Saya adalah Campus Assistant, chatbot yang siap membantu kamu dengan segala hal tentang dunia perkuliahan! Dari tips akademik, organisasi, kehidupan mahasiswa, sampai persiapan karir. Tanya apa saja, saya siap bantu! 🤖🎓',
    
    // Default response
    'default': 'Pertanyaan menarik! Tapi saya lebih fokus membantu seputar dunia perkuliahan seperti: tips kuliah, organisasi, ujian, kehidupan mahasiswa, magang, dan persiapan karir. Coba tanyakan hal-hal seputar itu ya! Atau klik quick questions di bawah! 😊📚'
};

// Functions
function toggleChatbot() {
    chatbotContainer.classList.toggle('active');
}

function closeChatbot() {
    chatbotContainer.classList.remove('active');
}

function addMessage(message, isUser) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    // If-else statements
    if (isUser) {
        messageDiv.classList.add('user-message');
    } else {
        messageDiv.classList.add('bot-message');
    }
    
    messageDiv.textContent = message;
    
    // DOM manipulation
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    // If-else statements untuk mencari jawaban yang sesuai
    if (chatbotResponses[lowerMessage]) {
        return chatbotResponses[lowerMessage];
    } else if (lowerMessage.includes('kuliah') || lowerMessage.includes('perkuliahan')) {
        return chatbotResponses['kuliah'];
    } else if (lowerMessage.includes('kampus') || lowerMessage.includes('universitas')) {
        return chatbotResponses['kampus'];
    } else if (lowerMessage.includes('belajar') || lowerMessage.includes('study')) {
        return chatbotResponses['belajar'];
    } else if (lowerMessage.includes('tugas') || lowerMessage.includes('pr') || lowerMessage.includes('assignment')) {
        return chatbotResponses['tugas'];
    } else if (lowerMessage.includes('ujian') || lowerMessage.includes('uts') || lowerMessage.includes('uas') || lowerMessage.includes('exam')) {
        return chatbotResponses['ujian'];
    } else if (lowerMessage.includes('ipk') || lowerMessage.includes('nilai') || lowerMessage.includes('grade')) {
        return chatbotResponses['ipk'];
    } else if (lowerMessage.includes('skripsi') || lowerMessage.includes('thesis') || lowerMessage.includes('ta') || lowerMessage.includes('tugas akhir')) {
        return chatbotResponses['skripsi'];
    } else if (lowerMessage.includes('dosen') || lowerMessage.includes('profesor') || lowerMessage.includes('lecturer')) {
        return chatbotResponses['dosen'];
    } else if (lowerMessage.includes('semester')) {
        return chatbotResponses['semester'];
    } else if (lowerMessage.includes('organisasi') || lowerMessage.includes('ormawa')) {
        return chatbotResponses['organisasi'];
    } else if (lowerMessage.includes('bem')) {
        return chatbotResponses['bem'];
    } else if (lowerMessage.includes('ukm')) {
        return chatbotResponses['ukm'];
    } else if (lowerMessage.includes('himpunan') || lowerMessage.includes('hima')) {
        return chatbotResponses['himpunan'];
    } else if (lowerMessage.includes('mahasiswa') || lowerMessage.includes('student')) {
        return chatbotResponses['mahasiswa'];
    } else if (lowerMessage.includes('teman') || lowerMessage.includes('pertemanan') || lowerMessage.includes('friend')) {
        return chatbotResponses['teman'];
    } else if (lowerMessage.includes('kost') || lowerMessage.includes('indekos')) {
        return chatbotResponses['kost'];
    } else if (lowerMessage.includes('uang') || lowerMessage.includes('keuangan') || lowerMessage.includes('budget')) {
        return chatbotResponses['uang'];
    } else if (lowerMessage.includes('magang') || lowerMessage.includes('internship')) {
        return chatbotResponses['magang'];
    } else if (lowerMessage.includes('cv') || lowerMessage.includes('resume')) {
        return chatbotResponses['cv'];
    } else if (lowerMessage.includes('interview') || lowerMessage.includes('wawancara')) {
        return chatbotResponses['interview'];
    } else if (lowerMessage.includes('stress') || lowerMessage.includes('tertekan')) {
        return chatbotResponses['stress'];
    } else if (lowerMessage.includes('burnout') || lowerMessage.includes('kelelahan')) {
        return chatbotResponses['burnout'];
    } else if (lowerMessage.includes('motivasi') || lowerMessage.includes('semangat')) {
        return chatbotResponses['motivasi'];
    } else if (lowerMessage.includes('lelah') || lowerMessage.includes('capek')) {
        return chatbotResponses['lelah'];
    } else if (lowerMessage.includes('halo') || lowerMessage.includes('hai') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return chatbotResponses['halo'];
    } else if (lowerMessage.includes('terima kasih') || lowerMessage.includes('thanks') || lowerMessage.includes('thank you') || lowerMessage.includes('makasih')) {
        return chatbotResponses['terima kasih'];
    } else if (lowerMessage.includes('siapa') || lowerMessage.includes('kamu') || lowerMessage.includes('who')) {
        return chatbotResponses['siapa'];
    } else if (lowerMessage.includes('tips') || lowerMessage.includes('saran') || lowerMessage.includes('cara')) {
        return chatbotResponses['bagaimana cara sukses kuliah?'];
    } else if (lowerMessage.includes('sukses')) {
        return chatbotResponses['bagaimana cara sukses kuliah?'];
    } else if (lowerMessage.includes('manfaat')) {
        return chatbotResponses['apa manfaat ikut organisasi?'];
    } else {
        return chatbotResponses['default'];
    }
}

function sendMessage() {
    const message = userInput.value.trim();
    
    // If-else statement untuk validasi
    if (message === '') {
        return;
    }
    
    // Tambahkan pesan user
    addMessage(message, true);
    
    // Kosongkan input
    userInput.value = '';
    
    // Simulasi typing delay
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, false);
    }, 600);
}

function handleQuickQuestion(question) {
    addMessage(question, true);
    
    setTimeout(() => {
        const botResponse = getBotResponse(question);
        addMessage(botResponse, false);
    }, 600);
}

// Event listeners
chatbotToggle.addEventListener('click', toggleChatbot);
closeBtn.addEventListener('click', closeChatbot);
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', function(e) {
    // If-else statement untuk enter key
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Event listener untuk quick buttons
quickBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        const question = this.getAttribute('data-question');
        handleQuickQuestion(question);
    });
});

// Fungsi tambahan untuk mencegah error
window.addEventListener('error', function(e) {
    console.log('Error tertangkap:', e.message);
    // Website tetap berjalan tanpa error
    return true;
});

// Log untuk memastikan JavaScript berjalan
console.log('Campus Assistant Chatbot loaded successfully!');
console.log('Tema: Dunia Perkuliahan - Yellow to Red Gradient');