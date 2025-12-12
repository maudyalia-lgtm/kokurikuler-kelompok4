/* =================================================================
   1. RESET DAN FONT GLOBAL
   ================================================================= */
* {
    margin: 0;
    padding: 0;
    /* Memastikan padding dan border tidak menambah ukuran elemen */
    box-sizing: border-box; 
}

body {
    /* Font yang bersih dan mudah dibaca */
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    /* Latar belakang krem lembut (seperti kertas kuno/tanah) */
    background-color: #FDF8F0; 
    color: #333;
    line-height: 1.6;
}

main {
    /* Konten utama di tengah dan memiliki batas lebar */
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
}

a {
    text-decoration: none;
    color: #8B4513; /* Warna cokelat untuk tautan */
    transition: color 0.3s;
}

a:hover {
    color: #FF8C00;
}

hr {
    border: none;
    height: 1px;
    background-color: #D7CCC8;
    margin: 40px auto;
    max-width: 800px;
}


/* =================================================================
   2. STYLING HEADER DAN NAVIGASI
   ================================================================= */
header {
    /* Cokelat gelap (seperti biji kopi/rempah) */
    background-color: #4E342E; 
    color: white;
    padding: 15px 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    /* Garis oranye sebagai aksen Nusantara */
    border-bottom: 5px solid #FF8C00; 
    position: sticky; /* Agar header tetap terlihat saat scroll */
    top: 0;
    z-index: 1000;
}

.logo h1 {
    font-size: 1.8em;
    margin: 0;
    color: white;
}

nav ul {
    list-style: none;
    display: flex;
}

nav ul li {
    margin-left: 25px;
}

nav ul li a {
    color: white;
    font-weight: bold;
    padding: 5px 0;
}

nav ul li a:hover {
    color: #FFA07A; /* Oranye muda saat kursor di atas */
}


/* =================================================================
   3. HERO SECTION (BANNER UTAMA)
   ================================================================= */
.hero {
     /* Ganti 'pemandangan' dea */
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('placeholder-bg.jpg') no-repeat center center/cover;
    color: white;
    text-align: center;
    padding: 120px 20px;
    margin-bottom: 40px;
    border-radius: 10px;
}

.hero h2 {
    font-size: 2.5em;
    margin-bottom: 15px;
}

.hero p {
    font-size: 1.2em;
    margin-bottom: 30px;
}

.cta-button {
    display: inline-block;
    background-color: #FF8C00; /* Oranye terang, warna utama CTA */
    color: white;
    padding: 12px 30px;
    border-radius: 5px;
    font-weight: bold;
    letter-spacing: 1px;
    cursor: pointer; /* Pastikan terlihat bisa diklik */
}

.cta-button:hover {
    background-color: #E67E22;
}

/* Tombol sekunder (untuk peta) */
.secondary {
    background-color: transparent;
    border: 2px solid #8B4513;
    color: #8B4513;
}

.secondary:hover {
    background-color: #8B4513;
    color: white;
}


/* =================================================================
   4. SEKSI DIREKTORI LENGKAP (#jelajahi)
   ================================================================= */
.section-title {
    color: #4E342E;
    font-size: 2.2em;
    text-align: center;
    margin-bottom: 10px;
    padding-top: 20px; 
}

.section-subtitle {
    text-align: center;
    color: #666;
    margin-bottom: 40px;
    font-size: 1.1em;
}

/* Styling Filter Buttons */
.filter-controls {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-bottom: 40px;
    padding: 10px;
    border-bottom: 2px solid #D7CCC8;
}

.filter-btn {
    background-color: #EFEBE9; 
    color: #4E342E;
    border: 2px solid #D7CCC8;
    padding: 10px 20px;
    border-radius: 20px; 
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.3s, border-color 0.3s, color 0.3s;
    font-size: 0.95em;
}

.filter-btn:hover {
    background-color: #FFD700;
    color: #4E342E;
}

.filter-btn.active {
    /* Tombol yang sedang aktif */
    background-color: #FF8C00; 
    color: white;
    border-color: #FF8C00;
}

/* Styling untuk Area Deskripsi Interaktif */
.filter-description {
    max-width: 800px;
    margin: 20px auto 30px auto;
    padding: 20px;
    border-left: 5px solid #FF8C00; /* Garis aksen oranye */
    background-color: #FFF3E0; /* Latar belakang sangat lembut */
    border-radius: 5px;
    font-style: italic;
    opacity: 0;
    transition: opacity 0.5s;
    /* Penting: Pastikan ini disembunyikan di awal */
    display: none; 
}

.filter-description.show {
    opacity: 1;
}

.filter-description h4 {
    color: #8B4513;
    margin-bottom: 5px;
}

.filter-description p {
    color: #5D4037;
    font-size: 1em;
    margin: 0;
}


/* =================================================================
   5. TAMPILAN KARTU (CARD)
   ================================================================= */
.card-container {
    /* Menggunakan Flexbox untuk tata letak yang rapi dan responsif */
    display: flex;
    gap: 30px;
    flex-wrap: wrap; 
    justify-content: center; /* Kartu di tengah */
}

.content-card {
    /* Setiap kartu mengambil ruang yang fleksibel, minimal 300px */
    flex: 1 1 300px; 
    background-color: white;
    /* Sudut melengkung */
    border-radius: 12px;
    overflow: hidden; 
    /* Efek bayangan agar terlihat seperti kartu sungguhan */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1); 
    
    /* BARIS TRANSISI PENTING UNTUK FILTER JavaScript */
    transition: transform 0.3s, box-shadow 0.3s, opacity 0.5s; 
    
    padding-bottom: 15px;
    max-width: 350px;
}

.content-card:hover {
    /* Kartu terangkat saat di-hover */
    transform: translateY(-8px); 
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.content-card img {
    width: 100%;
    height: 220px; /* Tinggi gambar konsisten */
    object-fit: cover;
    display: block;
}

.content-card h4 {
    color: #4E342E;
    margin: 15px 15px 5px 15px;
    font-size: 1.4em;
}

.content-card .region {
    color: #FF8C00; /* Warna aksen untuk wilayah/daerah */
    font-style: normal;
    font-weight: bold;
    margin: 0 15px 15px 15px;
    font-size: 1em;
}

.content-card .read-more {
    display: inline-block;
    margin: 0 15px;
    color: #007bff;
    font-weight: bold;
    border-bottom: 1px solid #007bff;
}


/* =================================================================
   6. SECTION SOROTAN LAMA & PETA
   ================================================================= */
.highlight-section {
    padding: 20px 0; 
}

.highlight-section h3 {
    color: #8B4513; 
    margin-bottom: 10px;
    border-bottom: 3px solid #FFC107; 
    padding-bottom: 5px;
    display: inline-block;
}

.highlight-section > p {
    margin-bottom: 30px;
    font-style: italic;
    color: #666;
}

.map-section {
    background-color: #EFEBE9;
    padding: 40px 20px;
    border-radius: 10px;
    margin-top: 40px;
    text-align: center;
}

#interactive-map {
    background-color: #D7CCC8; 
    height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #8D6E63;
    font-style: italic;
    margin: 20px auto;
    border-radius: 5px;
    width: 100%;
}


/* =================================================================
   7. TENTANG KAMI SECTION (#tentang)
   ================================================================= */
.about-section {
    padding: 60px 0;
    text-align: center;
}

.about-section .section-title {
    color: #4E342E; 
    font-size: 2.2em;
    margin-bottom: 25px;
}

.about-content {
    max-width: 900px;
    margin: 0 auto;
}

.about-content p {
    font-size: 1.1em;
    margin-bottom: 20px;
    color: #555;
}

.stats-container {
    display: flex;
    justify-content: space-around;
    gap: 20px;
    margin: 40px 0;
}

.stat-box {
    background-color: #F8EFE4; 
    padding: 20px;
    border-radius: 8px;
    flex: 1;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.stat-box h4 {
    font-size: 2em;
    color: #FF8C00; 
    margin-bottom: 5px;
}

.stat-box p {
    font-size: 0.9em;
    color: #4E342E;
    margin: 0;
}


/* =================================================================
   8. FOOTER
   ================================================================= */
footer {
    background-color: #3E2723; 
    color: #D7CCC8;
    padding: 30px 50px;
    text-align: center;
    margin-top: 50px;
}

.footer-links ul {
    list-style: none;
    padding: 0;
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 15px;
}

.footer-links a {
    color: #FFB74D;
}

.footer-links a:hover {
    color: white;
}

.social-media p {
    margin-bottom: 15px;
}

footer p {
    font-size: 0.8em;
}


/* =================================================================
   9. RESPONSIVE DESIGN
   ================================================================= */
@media (max-width: 768px) {
    header {
        flex-direction: column;
        padding: 15px 20px;
    }

    nav ul {
        margin-top: 15px;
        flex-wrap: wrap;
        justify-content: center;
    }

    nav ul li {
        margin: 5px 10px;
    }

    .hero {
        padding: 80px 20px;
    }
    
    .filter-controls {
        flex-wrap: wrap;
    }

    .content-card {
        flex: 1 1 100%;
        max-width: 100%;
    }
    
    .stats-container {
        flex-direction: column;
    }
}