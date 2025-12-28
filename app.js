const STORE = {
    services: [
        { t: "Enterprise E-Commerce", p: "12.5jt", d: "Sistem toko online skala besar dengan integrasi payment gateway." },
        { t: "Elite Landing Page", p: "850k", d: "Halaman penjualan dengan konversi tinggi dan desain futuristik." },
        { t: "Mobile App Development", p: "15jt", d: "Aplikasi Android & iOS native untuk kebutuhan bisnis modern." },
        { t: "Company Profile Pro", p: "3.5jt", d: "Website representasi perusahaan dengan performa SEO terbaik." },
        { t: "Cyber Security Audit", p: "6jt", d: "Audit keamanan sistem dan perlindungan dari serangan siber." },
        { t: "Cloud ERP System", p: "25jt", d: "Sistem manajemen sumber daya perusahaan terintegrasi cloud." },
        { t: "SEO Dominator", p: "4jt", d: "Optimasi peringkat 1 Google untuk kata kunci kompetitif." },
        { t: "API Custom Engine", p: "3jt", d: "Pembuatan backend API untuk integrasi sistem pihak ketiga." },
        { t: "Sistem Akademik Digital", p: "8jt", d: "Manajemen sekolah, nilai, dan absensi online terpadu." },
        { t: "Maintenance Premium", p: "500k", d: "Update konten rutin, backup harian, dan support 24/7." },
        { t: "AI Chatbot Integration", p: "5.5jt", d: "Integrasi asisten cerdas AI untuk layanan pelanggan otomatis." },
        { t: "UI/UX Design Master", p: "2jt", d: "Desain antarmuka pengguna kelas dunia berbasis riset." },
        { t: "Blockchain Solution", p: "30jt", d: "Implementasi teknologi smart contract dan desentralisasi." },
        { t: "Scraping Expert", p: "1.5jt", d: "Pengambilan data otomatis skala besar dari berbagai website." },
        { t: "Jasa Koding Urgent", p: "Nego", d: "Penyelesaian tugas koding atau bug sistem dalam 24 jam." }
    ],
    portfolio: [
        { t: "Global Bank App", c: "Fintech", d: "Aplikasi perbankan dengan standar enkripsi militer." },
        { t: "City Hub Dashboard", c: "Govtech", d: "Sistem monitoring infrastruktur kota pintar (Smart City)." },
        { t: "Zenith Market", c: "Retail", d: "Platform e-commerce dengan 1 juta+ pengguna aktif." },
        { t: "HealthConnect", c: "Medtech", d: "Digitalisasi rekam medis dan konsultasi dokter online." },
        { t: "EduSmart Portal", c: "Edutech", d: "Learning Management System untuk universitas ternama." },
        { t: "LogiTrack Pro", c: "Logistics", d: "Sistem pelacakan pengiriman barang internasional." },
        { t: "LuxStay Booking", c: "Travel", d: "Situs pemesanan hotel dan villa mewah di Bali." },
        { t: "RealEstate Finder", c: "Property", d: "Pencarian properti berbasis peta interaktif 3D." },
        { t: "Foodie Delivery", c: "FnB", d: "Aplikasi pengantaran makanan dengan fitur tracking." },
        { t: "LawyerSync", c: "Legal", d: "Platform manajemen kasus dan dokumen firma hukum." },
        { t: "CryptoFlow", c: "Web3", d: "Dashboard analisis pergerakan aset cryptocurrency." },
        { t: "FactoryAuto", c: "Industrial", d: "Monitoring mesin pabrik berbasis Internet of Things (IoT)." },
        { t: "HR-Master", c: "Enterprise", d: "Sistem penggajian dan manajemen SDM otomatis." },
        { t: "NewsWave", c: "Media", d: "Portal berita harian dengan sistem monetisasi iklan." },
        { t: "CharityCloud", c: "NGO", d: "Platform penggalangan dana sosial yang transparan." }
    ],
    news: [
        { t: "AI & Masa Depan Web", d: "Bagaimana kecerdasan buatan mengubah cara kita browsing." },
        { t: "Keamanan Data 2026", d: "Persiapan menghadapi ancaman siber generasi terbaru." },
        { t: "Promo JokiWeb Pro", d: "Potongan harga khusus untuk UMKM di awal tahun." },
        { t: "Framework Terbaik", d: "Mengapa Next.js masih merajai dunia pengembangan web." },
        { t: "Optimasi Core Vitals", d: "Cara mencapai skor 100 di Google PageSpeed Insights." },
        { t: "Strategi SEO Modern", d: "Lupakan keyword stuffing, fokus pada User Intent." },
        { t: "Web3 Outlook", d: "Kapan teknologi blockchain akan digunakan secara massal?" },
        { t: "Update Dark Mode", d: "Kami baru saja memperbarui UX mode gelap di sistem kami." },
        { t: "Mobile First Design", d: "Pentingnya mengutamakan pengguna HP di tahun 2026." },
        { t: "API Security Tips", d: "Cara mengamankan endpoint Anda dari akses ilegal." },
        { t: "Pindah ke Cloud", d: "Efisiensi biaya operasional dengan infrastruktur cloud." },
        { t: "Workshop Mahasiswa", d: "JokiWeb membuka beasiswa koding untuk 50 talenta." },
        { t: "Clean Code Standard", d: "Mengapa kami sangat peduli dengan kerapihan koding." },
        { t: "Event Tech 2026", d: "JokiWeb akan hadir di pameran teknologi Asia Tenggara." },
        { t: "Terima Kasih Klien", d: "Kami telah sukses menangani 5000+ project tahun ini." }
    ]
};

// --- LOGIKA UTAMA ---

function navigate(page) {
    const root = document.getElementById('content-root');
    const floatHome = document.getElementById('float-home');
    
    // Tampilkan tombol float jika bukan di home
    page === 'home' ? floatHome.classList.add('hidden') : floatHome.classList.remove('hidden');

    root.classList.remove('fade-in');
    setTimeout(() => {
        root.innerHTML = renderPage(page);
        root.classList.add('fade-in');
        window.scrollTo(0, 0);
    }, 200);
}

function renderPage(page) {
    const backBtn = `<div class="back-nav" onclick="navigate('home')"><i class="fas fa-arrow-left"></i> Kembali ke Home</div>`;

    if (page === 'home') {
        return `
            <div class="hero-text">
                <h1>Crafting Digital<br><span style="color:var(--primary)">Masterpieces.</span></h1>
                <p style="font-size:1.2rem; opacity:0.8; max-width:700px; margin:0 auto">Kami adalah mitra teknologi untuk solusi web, sistem enterprise, dan optimasi digital skala global.</p>
            </div>
            <div class="grid">
                <div class="card" onclick="navigate('services')"><h3>15 Pilihan Layanan</h3><p>Cek paket harga terbaik untuk bisnis Anda.</p></div>
                <div class="card" onclick="navigate('portfolio')"><h3>15 Showcase Project</h3><p>Lihat bukti kualitas pengerjaan tim kami.</p></div>
                <div class="card" onclick="navigate('news')"><h3>15 Berita Terbaru</h3><p>Wawasan dunia teknologi dan promo update.</p></div>
            </div>`;
    }

    if (page === 'services') {
        return `
            ${backBtn}
            <h1 style="margin-bottom:40px; text-align:center">Layanan <span style="color:var(--primary)">Unggulan</span></h1>
            <div class="grid">
                ${STORE.services.map(s => `
                    <div class="card">
                        <h3>${s.t}</h3>
                        <div class="price">Rp ${s.p}</div>
                        <p>${s.d}</p>
                        <button class="btn-cta" style="width:100%; margin-top:20px" onclick="navigate('contact')">Order Sekarang</button>
                    </div>
                `).join('')}
            </div>`;
    }

    if (page === 'portfolio') {
        return `
            ${backBtn}
            <h1 style="margin-bottom:40px; text-align:center">Portfolio <span style="color:var(--primary)">Eksklusif</span></h1>
            <div class="grid">
                ${STORE.portfolio.map(p => `
                    <div class="card">
                        <small style="color:var(--primary); font-weight:800">${p.c}</small>
                        <h3 style="margin-top:10px">${p.t}</h3>
                        <p>${p.d}</p>
                    </div>
                `).join('')}
            </div>`;
    }

    if (page === 'news') {
        return `
            ${backBtn}
            <h1 style="margin-bottom:40px; text-align:center">Berita <span style="color:var(--primary)">Teknologi</span></h1>
            <div class="grid">
                ${STORE.news.map(n => `
                    <div class="card">
                        <h3>${n.t}</h3>
                        <p>${n.d}</p>
                    </div>
                `).join('')}
            </div>`;
    }

    if (page === 'contact') {
        return `
            ${backBtn}
            <div class="contact-form">
                <h2 style="margin-bottom:30px">Konsultasi Project</h2>
                <form onsubmit="handleForm(event)">
                    <label>Nama Lengkap</label>
                    <input type="text" id="fn" placeholder="" required>
                    <label>Pilih Layanan</label>
                    <select id="sl">
                        ${STORE.services.map(s => `<option>${s.t}</option>`).join('')}
                    </select>
                    <label>Deskripsi Project</label>
                    <textarea id="ds" rows="5" placeholder="Jelaskan kebutuhan Anda..." required></textarea>
                    <button type="submit" class="btn-cta" style="width:100%">Kirim ke WhatsApp</button>
                </form>
            </div>`;
    }
}

// THEME TOGGLE
document.getElementById('theme-btn').addEventListener('click', () => {
    const b = document.body;
    const i = document.querySelector('#theme-btn i');
    if(b.classList.contains('dark-mode')) {
        b.classList.replace('dark-mode', 'light-mode');
        i.classList.replace('fa-sun', 'fa-moon');
    } else {
        b.classList.replace('light-mode', 'dark-mode');
        i.classList.replace('fa-moon', 'fa-sun');
    }
});

function handleForm(e) {
    e.preventDefault();
    const text = `Halo JokiWeb Pro!%0ASaya: ${document.getElementById('fn').value}%0AOrder: ${document.getElementById('sl').value}%0ADeskripsi: ${document.getElementById('ds').value}`;
    window.open(`https://wa.me/6285231014119?text=${text}`, '_blank');
}

window.onload = () => navigate('home');