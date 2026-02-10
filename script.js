/**
 * LIB-HUB v2.0 - Integrated Library System
 * Fitur: REST API Integration, Theme Toggle, Multi-language, Pagination (Slider Style)
 */

// ==========================================
// KONFIGURASI & STATE MANAGEMENT
// ==========================================
const API_URL = 'http://localhost/library/api.php/records';

const CONFIG = {
    itemsPerPage: 5,
    storageKeys: {
        theme: 'libhub_theme',
        language: 'libhub_language'
    }
};

let state = {
    pelanggan: [],
    transaksi: [],
    filteredTransaksi: [],
    currentPage: 1,
    currentLang: 'id',
    currentTheme: 'light'
};

// ==========================================
// TRANSLATIONS
// ==========================================
const translations = {
    id: {
        'dashboard-title': 'Dasbor Kelola',
        'dashboard-subtitle': 'Manajemen sirkulasi buku dan data anggota perpustakaan.',
        'export-report': 'Ekspor Laporan',
        'refresh-data': 'Perbarui Data',
        'member-registration': 'Registrasi Anggota',
        'full-name': 'Nama Lengkap',
        'enter-name': 'Masukkan nama...',
        'whatsapp-number': 'Nomor WhatsApp',
        'save-member': 'Simpan Anggota',
        'loan-transaction': 'Transaksi Pinjam',
        'select-member': 'Pilih Anggota',
        'search-member': 'Cari Nama Anggota...',
        'book-title': 'Judul Aset / Buku',
        'book-title-placeholder': 'Judul buku...',
        'loan-date': 'Tanggal Peminjaman',
        'create-loan': 'Buat Peminjaman',
        'recent-transactions': 'Riwayat Transaksi Terkini',
        'total': 'Total',
        'search-placeholder': 'Cari nama peminjam atau judul buku...',
        'no': 'No.',
        'borrower': 'Peminjam',
        'library-asset': 'Aset Pustaka',
        'issue-date': 'Tanggal Keluar',
        'status': 'Status',
        'action': 'Aksi',
        'borrowed': 'Dipinjam',
        'showing': 'Menampilkan',
        'of': 'dari',
        'footer-text': '© 2026 LIB-HUB v2.0. Dirancang untuk efisiensi maksimal.'
    },
    en: {
        'dashboard-title': 'Management Dashboard',
        'dashboard-subtitle': 'Book circulation and library member data management.',
        'export-report': 'Export Report',
        'refresh-data': 'Refresh Data',
        'member-registration': 'Member Registration',
        'full-name': 'Full Name',
        'enter-name': 'Enter name...',
        'whatsapp-number': 'WhatsApp Number',
        'save-member': 'Save Member',
        'loan-transaction': 'Loan Transaction',
        'select-member': 'Select Member',
        'search-member': 'Search Member Name...',
        'book-title': 'Book / Asset Title',
        'book-title-placeholder': 'Book title...',
        'loan-date': 'Loan Date',
        'create-loan': 'Create Loan',
        'recent-transactions': 'Recent Transaction History',
        'total': 'Total',
        'search-placeholder': 'Search borrower name or book title...',
        'no': 'No.',
        'borrower': 'Borrower',
        'library-asset': 'Library Asset',
        'issue-date': 'Issue Date',
        'status': 'Status',
        'action': 'Action',
        'borrowed': 'Borrowed',
        'showing': 'Showing',
        'of': 'of',
        'footer-text': '© 2026 LIB-HUB v2.0. Designed for maximum efficiency.'
    }
};

// ==========================================
// INISIALISASI
// ==========================================
document.addEventListener('DOMContentLoaded', async function() {
    initTheme();
    initLanguage();
    initEventListeners();
    
    const dateInput = document.getElementById('tanggalPinjam');
    if(dateInput) dateInput.value = getTodayDate();

    await refreshAllData();
    
    updateClock();
    setInterval(updateClock, 1000);
});

async function refreshAllData() {
    await loadPelanggan();
    await loadTransaksi();
}

// ==========================================
// API DATA FETCHING
// ==========================================
async function loadPelanggan() {
    try {
        const response = await fetch(`${API_URL}/pelanggan?order=nama`);
        const data = await response.json();
        state.pelanggan = data.records || [];
        renderPelangganOptions();
    } catch (error) {
        console.error('Error loading pelanggan:', error);
    }
}

async function loadTransaksi() {
    try {
        const response = await fetch(`${API_URL}/transaksi?join=pelanggan&order=id,desc`);
        const data = await response.json();
        state.transaksi = data.records || [];
        state.filteredTransaksi = [...state.transaksi];
        renderTransaksiTable();
    } catch (error) {
        console.error('Error loading transaksi:', error);
        showError('Gagal memuat data dari server');
    }
}

// ==========================================
// CREATE & DELETE
// ==========================================
async function handlePelangganSubmit(e) {
    e.preventDefault();
    const nama = document.getElementById('namaPelanggan').value.trim();
    const noHp = document.getElementById('noHp').value.trim();

    if (!nama || !noHp) return showError('Field tidak boleh kosong');

    try {
        const response = await fetch(`${API_URL}/pelanggan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nama, no_hp: noHp })
        });

        if (response.ok) {
            showSuccess(state.currentLang === 'id' ? 'Anggota berhasil ditambahkan!' : 'Member added!');
            e.target.reset();
            await loadPelanggan();
        }
    } catch (error) {
        showError(error.message);
    }
}

async function handleTransaksiSubmit(e) {
    e.preventDefault();
    const pelangganId = document.getElementById('pelangganId').value;
    const judulBuku = document.getElementById('judulBuku').value.trim();
    const tanggalPinjam = document.getElementById('tanggalPinjam').value;

    if (!pelangganId || !judulBuku) return showError('Pilih pelanggan dan judul buku');

    try {
        const response = await fetch(`${API_URL}/transaksi`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                pelanggan_id: parseInt(pelangganId),
                judul_buku: judulBuku,
                tanggal_pinjam: tanggalPinjam
            })
        });

        if (response.ok) {
            showSuccess('Transaksi Berhasil!');
            e.target.reset();
            document.getElementById('tanggalPinjam').value = getTodayDate();
            state.currentPage = 1; // Kembali ke hal 1 untuk melihat data terbaru
            await loadTransaksi();
        }
    } catch (error) {
        showError(error.message);
    }
}

async function deleteTransaksi(id) {
    const msg = state.currentLang === 'id' ? 'Hapus transaksi ini?' : 'Delete this transaction?';
    if (!confirm(msg)) return;

    try {
        const response = await fetch(`${API_URL}/transaksi/${id}`, { method: 'DELETE' });
        if (response.ok) {
            await loadTransaksi();
        }
    } catch (error) {
        showError('Gagal menghapus data');
    }
}

// ==========================================
// UI RENDERING
// ==========================================
function renderPelangganOptions() {
    const select = document.getElementById('pelangganId');
    if(!select) return;
    select.innerHTML = `<option value="">-- ${translations[state.currentLang]['select-member']} --</option>`;
    state.pelanggan.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.nama} - ${p.no_hp}`;
        select.appendChild(option);
    });
}

function renderTransaksiTable() {
    const tbody = document.getElementById('tabelTransaksi');
    if(!tbody) return;

    const startIndex = (state.currentPage - 1) * CONFIG.itemsPerPage;
    const paginatedData = state.filteredTransaksi.slice(startIndex, startIndex + CONFIG.itemsPerPage);
    
    tbody.innerHTML = '';

    if (paginatedData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No data found</td></tr>`;
    } else {
        paginatedData.forEach((t, index) => {
            const rowNo = startIndex + index + 1;
            const nama = t.pelanggan_id?.nama || 'N/A';
            const hp = t.pelanggan_id?.no_hp || 'N/A';
            const statusLabel = translations[state.currentLang]['borrowed'];

            tbody.innerHTML += `
                <tr>
                    <td>${String(rowNo).padStart(2, '0')}</td>
                    <td>
                        <div class="fw-bold">${nama}</div>
                        <small class="text-muted">${hp}</small>
                    </td>
                    <td>${t.judul_buku}</td>
                    <td>${formatDate(t.tanggal_pinjam)}</td>
                    <td><span class="badge bg-primary">${statusLabel}</span></td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteTransaksi(${t.id})">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
    }
    
    const totalEl = document.getElementById('totalTransaksi');
    if(totalEl) totalEl.textContent = state.filteredTransaksi.length;
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(state.filteredTransaksi.length / CONFIG.itemsPerPage);
    const container = document.getElementById('paginationControls');
    if(!container) return;

    container.innerHTML = '';
    if(totalPages <= 1 && state.filteredTransaksi.length <= CONFIG.itemsPerPage) {
        updateShowingInfo();
        return;
    }

    const maxVisible = 5;
    let startPage = Math.max(1, state.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    // Prev Button
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${state.currentPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#"><i class="bi bi-chevron-left"></i></a>`;
    prevLi.onclick = (e) => {
        e.preventDefault();
        if(state.currentPage > 1) {
            state.currentPage--;
            renderTransaksiTable();
        }
    };
    container.appendChild(prevLi);

    // Page Numbers
    for (let i = startPage; i <= endPage; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${state.currentPage === i ? 'active' : ''}`;
        li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
        li.onclick = (e) => {
            e.preventDefault();
            state.currentPage = i;
            renderTransaksiTable();
        };
        container.appendChild(li);
    }

    // Next Button
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${state.currentPage === totalPages ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#"><i class="bi bi-chevron-right"></i></a>`;
    nextLi.onclick = (e) => {
        e.preventDefault();
        if(state.currentPage < totalPages) {
            state.currentPage++;
            renderTransaksiTable();
        }
    };
    container.appendChild(nextLi);

    updateShowingInfo();
}

function updateShowingInfo() {
    const showingStart = document.getElementById('showingStart');
    const showingEnd = document.getElementById('showingEnd');
    const showingTotal = document.getElementById('showingTotal');

    if(showingStart && showingEnd && showingTotal) {
        const total = state.filteredTransaksi.length;
        const start = total > 0 ? (state.currentPage - 1) * CONFIG.itemsPerPage + 1 : 0;
        const end = Math.min(state.currentPage * CONFIG.itemsPerPage, total);
        
        showingStart.textContent = start;
        showingEnd.textContent = end;
        showingTotal.textContent = total;
    }
}

// ==========================================
// SEARCH, THEME, LANG, UTILS
// ==========================================
function handleSearch(e) {
    const term = e.target.value.toLowerCase();
    state.filteredTransaksi = state.transaksi.filter(t => 
        (t.pelanggan_id?.nama || '').toLowerCase().includes(term) || 
        (t.judul_buku || '').toLowerCase().includes(term)
    );
    state.currentPage = 1;
    renderTransaksiTable();
}

function initEventListeners() {
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
    document.getElementById('formPelanggan')?.addEventListener('submit', handlePelangganSubmit);
    document.getElementById('formTransaksi')?.addEventListener('submit', handleTransaksiSubmit);
    document.getElementById('searchInput')?.addEventListener('input', handleSearch);
    document.getElementById('btnRefresh')?.addEventListener('click', refreshAllData);
}

function toggleTheme() {
    state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(state.currentTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(CONFIG.storageKeys.theme, theme);
    const icon = document.getElementById('themeIcon');
    if(icon) icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
}

function initTheme() {
    state.currentTheme = localStorage.getItem(CONFIG.storageKeys.theme) || 'light';
    applyTheme(state.currentTheme);
}

function toggleLanguage() {
    state.currentLang = state.currentLang === 'id' ? 'en' : 'id';
    applyLanguage(state.currentLang);
}

function applyLanguage(lang) {
    state.currentLang = lang;
    localStorage.setItem(CONFIG.storageKeys.language, lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    const langText = document.getElementById('langText');
    if(langText) langText.textContent = lang.toUpperCase();
    renderPelangganOptions();
    renderTransaksiTable();
}

function initLanguage() {
    state.currentLang = localStorage.getItem(CONFIG.storageKeys.language) || 'id';
    applyLanguage(state.currentLang);
}

function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById('clock');
    const dateEl = document.getElementById('currentDate');
    if(clockEl) clockEl.textContent = now.toLocaleTimeString('id-ID', { hour12: false });
    if(dateEl) dateEl.textContent = now.toLocaleDateString(state.currentLang === 'id' ? 'id-ID' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function formatDate(dateString) {
    if(!dateString) return '-';
    return new Date(dateString).toLocaleDateString(state.currentLang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

function showSuccess(msg) { alert("✅ " + msg); }
function showError(msg) { alert("❌ " + msg); }

window.deleteTransaksi = deleteTransaksi;