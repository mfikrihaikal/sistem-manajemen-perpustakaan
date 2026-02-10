<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LIB-HUB // Sistem Manajemen Perpustakaan</title>
    
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
    <link rel="stylesheet" href="style.css">
    
</head>
<body>

    <nav class="navbar navbar-minimal sticky-top">
        <div class="container">
            <a class="brand-logo" href="#">
                <i class="bi bi-grid-1x2-fill me-2"></i>LIB-HUB
            </a>
            <div class="d-flex align-items-center gap-2">
                <button class="toggle-btn" id="langToggle" title="Change Language">
                    <i class="bi bi-translate"></i> <span id="langText">EN</span>
                </button>
                <button class="toggle-btn" id="themeToggle" title="Toggle Theme">
                    <i class="bi bi-moon-fill" id="themeIcon"></i>
                </button>
                <div class="text-end d-none d-md-block ms-2">
                    <div class="small fw-bold" id="clock">00:00:00</div>
                    <div class="text-muted" style="font-size: 0.7rem;" id="currentDate"></div>
                </div>
                <div class="vr mx-2"></div>
                <img src="https://ui-avatars.com/api/?name=Admin+Lib&background=4f46e5&color=fff" class="rounded-circle" width="32" alt="Avatar">
            </div>
        </div>
    </nav>

    <main class="container py-5">
        <header class="mb-5">
            <div class="row align-items-center">
                <div class="col-md-6">
                    <h2 class="fw-bold tracking-tight" data-i18n="dashboard-title">Dasbor Kelola</h2>
                    <p class="text-muted" data-i18n="dashboard-subtitle">Manajemen sirkulasi buku dan data anggota perpustakaan.</p>
                </div>
                <div class="col-md-6 text-md-end">
                    <button class="btn btn-outline-secondary btn-sm rounded-pill px-3 me-2">
                        <i class="bi bi-download me-1"></i> <span data-i18n="export-report">Ekspor Laporan</span>
                    </button>
                    <button class="btn btn-dark btn-sm rounded-pill px-3" onclick="location.reload()">
                        <i class="bi bi-arrow-clockwise me-1"></i> <span data-i18n="refresh-data">Perbarui Data</span>
                    </button>
                </div>
            </div>
        </header>

        <div class="row g-4">
            <div class="col-lg-4">
                <div class="card-modern mb-4 p-4">
                    <h6 class="fw-bold mb-3">
                        <i class="bi bi-person-plus me-2 text-primary"></i>
                        <span data-i18n="member-registration">Registrasi Anggota</span>
                    </h6>
                    <form id="formPelanggan">
                        <div class="mb-3">
                            <label class="form-label" data-i18n="full-name">Nama Lengkap</label>
                            <input type="text" class="form-control" id="namaPelanggan" data-i18n-placeholder="enter-name" placeholder="Masukkan nama..." required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-i18n="whatsapp-number">Nomor WhatsApp</label>
                            <input type="text" class="form-control" id="noHp" placeholder="0812..." required>
                        </div>
                        <button type="submit" class="btn btn-primary-modern mt-2">
                            <span data-i18n="save-member">Simpan Anggota</span>
                        </button>
                    </form>
                </div>

                <div class="card-modern p-4">
                    <h6 class="fw-bold mb-3">
                        <i class="bi bi-journal-bookmark me-2 text-primary"></i>
                        <span data-i18n="loan-transaction">Transaksi Pinjam</span>
                    </h6>
                    <form id="formTransaksi">
                        <div class="mb-3">
                            <label class="form-label" data-i18n="select-member">Pilih Anggota</label>
                            <select class="form-select" id="pelangganId" required>
                                <option value="" data-i18n="search-member">Cari Nama Anggota...</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-i18n="book-title">Judul Aset / Buku</label>
                            <input type="text" class="form-control" id="judulBuku" data-i18n-placeholder="book-title-placeholder" placeholder="Judul buku..." required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label" data-i18n="loan-date">Tanggal Peminjaman</label>
                            <input type="date" class="form-control" id="tanggalPinjam" required>
                        </div>
                        <button type="submit" class="btn btn-primary-modern mt-2">
                            <span data-i18n="create-loan">Buat Peminjaman</span>
                        </button>
                    </form>
                </div>
            </div>

            <div class="col-lg-8">
                <div class="card-modern overflow-hidden">
                    <div class="d-flex justify-content-between align-items-center p-4 border-bottom">
                        <h6 class="fw-bold m-0" data-i18n="recent-transactions">Riwayat Transaksi Terkini</h6>
                        <span class="badge bg-light text-dark border px-3 py-2 rounded-pill small">
                            <span data-i18n="total">Total</span>: <span id="totalTransaksi" class="fw-bold">0</span>
                        </span>
                    </div>
                    
                    <!-- Search Box -->
                    <div class="p-4 border-bottom">
                        <div class="search-box">
                            <i class="bi bi-search"></i>
                            <input type="text" class="form-control" id="searchInput" data-i18n-placeholder="search-placeholder" placeholder="Cari nama peminjam atau judul buku...">
                        </div>
                    </div>

                    <div class="table-responsive">
                        <table class="table table-modern align-middle mb-0">
                            <thead>
                                <tr>
                                    <th width="60" data-i18n="no">No.</th>
                                    <th data-i18n="borrower">Peminjam</th>
                                    <th data-i18n="library-asset">Aset Pustaka</th>
                                    <th data-i18n="issue-date">Tanggal Keluar</th>
                                    <th data-i18n="status">Status</th>
                                    <th class="text-end" data-i18n="action">Aksi</th>
                                </tr>
                            </thead>
                            <tbody id="tabelTransaksi">
                                <!-- Data will be populated by JavaScript -->
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="pagination-container">
                        <div class="text-muted small">
                            <span data-i18n="showing">Menampilkan</span> 
                            <span id="showingStart">0</span>-<span id="showingEnd">0</span> 
                            <span data-i18n="of">dari</span> 
                            <span id="showingTotal">0</span>
                        </div>
                        <nav>
                            <ul class="pagination" id="paginationControls">
                                <!-- Pagination buttons will be generated here -->
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <footer class="container py-5 mt-5 border-top">
        <div class="row align-items-center">
            <div class="col-md-6 text-center text-md-start">
                <p class="text-muted small mb-0" data-i18n="footer-text">&copy; 2026 LIB-HUB v2.0. Dirancang untuk efisiensi maksimal.</p>
            </div>
            <div class="col-md-6 text-center text-md-end mt-3 mt-md-0">
                <a href="#" class="text-muted small text-decoration-none me-3" data-i18n="help">Bantuan</a>
                <a href="#" class="text-muted small text-decoration-none" data-i18n="data-security">Keamanan Data</a>
            </div>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="script.js"></script>
</body>
</html>