// Pindah dari halaman 1 ke halaman 2
function nextPage() {
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
}

// Fungsi membuat tombol "Gak" kabur/menghindar saat didekati kursor
function moveButton() {
    const btnNo = document.getElementById('btn-no');
    
    // Menghitung posisi acak di dalam area layar browser
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - 50);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - 50);
    
    // Mengubah posisi tombol menjadi fixed dan acak
    btnNo.style.position = 'fixed';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
}

// Menampilkan halaman akhir dan memunculkan efek hujan hati
function showLove() {
    document.getElementById('page2').classList.add('hidden');
    document.getElementById('page3').classList.remove('hidden');
    
    // Jalankan efek hujan hati
    createHearts();
}

// Logika untuk membuat efek hujan hati (Hati berjatuhan)
function createHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-fall');
        heart.innerText = '❤️';
        
        // Posisi horizontal acak
        heart.style.left = Math.random() * 100 + 'vw';
        // Kecepatan jatuh acak
        heart.style.animationDuration = Math.random() * 2 + 2 + 's';
        
        document.body.appendChild(heart);
        
        // Hapus elemen hati setelah selesai animasi agar tidak berat
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300);
}