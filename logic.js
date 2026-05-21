/* ============================================
   SMART CITY DASHBOARD — JavaScript
   AI & Blockchain Powered Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // PAGE NAVIGATION — INI YANG BIKIN PINDAH HALAMAN
    // ===========================
    const navItems = document.querySelectorAll('.nav-item');
    const allPages = document.querySelectorAll('.page-content');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // 1. Hapus active dari semua nav
            navItems.forEach(n => n.classList.remove('active'));

            // 2. Tambah active ke yang diklik
            item.classList.add('active');

            // 3. Ambil target page
            const targetPage = item.getAttribute('data-page');

            // 4. Sembunyikan semua page
            allPages.forEach(page => {
                page.classList.add('page-hidden');
            });

            // 5. Tampilkan page yang dituju
            const targetElement = document.getElementById('page-' + targetPage);
            if (targetElement) {
                targetElement.classList.remove('page-hidden');
            }

            // 6. Scroll ke atas
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // 7. Inisialisasi chart halaman target (jika ada)
            initPageCharts(targetPage);

            // 8. Tutup sidebar di mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    // Chart instances tracker
    const chartInstances = {};

    function initPageCharts(page) {
        switch(page) {
            case 'ai-analytics':
                if (!chartInstances.aiPerf) createAIPerformanceChart();
                break;
            case 'traffic':
                if (!chartInstances.trafficCorridor) createTrafficCorridorChart();
                if (!chartInstances.accident) createAccidentChart();
                break;
            case 'energy':
                if (!chartInstances.energySector) createEnergySectorChart();
                break;
            case 'environment':
                if (!chartInstances.aqi) createAQIChart();
                break;
            case 'public-safety':
                if (!chartInstances.safetyZone) createSafetyZoneChart();
                break;
            case 'citizens':
                if (!chartInstances.complaint) createComplaintChart();
                if (!chartInstances.permit) createPermitChart();
                break;
            case 'reports':
                if (!chartInstances.performance) createPerformanceChart();
                if (!chartInstances.budget) createBudgetChart();
                break;
            case 'blockchain':
                if (!chartInstances.integrity2) createIntegrityChart2();
                break;
        }
    }

    // ===========================
    // LIVE TIME
    // ===========================
    function updateLiveTime() {
        const now = new Date();
        const options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        document.getElementById('liveTime').textContent = now.toLocaleTimeString('id-ID', options);
    }
    updateLiveTime();
    setInterval(updateLiveTime, 1000);

    // ===========================
    // SIDEBAR TOGGLE
    // ===========================
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && !sidebar.contains(e.target) && e.target !== menuToggle) {
            sidebar.classList.remove('open');
        }
    });

    // ===========================
    // NOTIFICATION PANEL
    // ===========================
    const notifBtn = document.getElementById('notifBtn');
    const notifPanel = document.getElementById('notifPanel');

    notifBtn.addEventListener('click', () => {
        notifPanel.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && e.target !== notifBtn) {
            notifPanel.classList.remove('show');
        }
    });

    document.querySelector('.mark-read')?.addEventListener('click', () => {
        document.querySelectorAll('.notif-item.unread').forEach(item => {
            item.classList.remove('unread');
        });
        document.querySelector('.notif-count').textContent = '0';
    });

    // ===========================
    // THEME TOGGLE
    // ===========================
    const themeToggle = document.getElementById('themeToggle');
    let isDark = false;

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        themeToggle.querySelector('i').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    });

    // ===========================
    // SPARKLINE CHARTS (Dashboard)
    // ===========================
    function createSparkline(id, data, color) {
        const ctx = document.getElementById(id);
        if (!ctx) return;
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.map((_, i) => i),
                datasets: [{
                    data: data,
                    borderColor: color,
                    borderWidth: 2,
                    fill: true,
                    backgroundColor: color + '15',
                    pointRadius: 0,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { display: false },
                    y: { display: false }
                },
                elements: { line: { capBezierPoints: true } }
            }
        });
    }

    createSparkline('sparkTraffic', [82, 85, 80, 88, 84, 86, 84.2], '#ef4444');
    createSparkline('sparkEnergy', [5.2, 5.0, 4.9, 5.1, 4.8, 4.9, 4.8], '#f59e0b');
    createSparkline('sparkWater', [94, 93, 92, 93, 91, 92, 92.5], '#3b82f6');
    createSparkline('sparkAir', [55, 50, 48, 45, 43, 44, 42], '#22c55e');
    createSparkline('sparkWaste', [70, 72, 74, 75, 76, 77, 78.3], '#a855f7');
    createSparkline('sparkBC', [1280000, 1281000, 1282000, 1283000, 1283500, 1284000, 1284567], '#6366f1');

    // ===========================
    // DASHBOARD: DENSITY CHART
    // ===========================
    const ctxDensity = document.getElementById('chartDensity');
    if (ctxDensity) {
        chartInstances.density = new Chart(ctxDensity, {
            type: 'line',
            data: {
                labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
                datasets: [
                    {
                        label: 'Aktual',
                        data: [72, 68, 75, 80, 92, 55, 45],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#6366f1',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5
                    },
                    {
                        label: 'AI Prediksi',
                        data: [74, 70, 73, 78, 95, 58, 42],
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.05)',
                        borderWidth: 2,
                        borderDash: [8, 4],
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#06b6d4',
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 }, callback: v => v + '%' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // DASHBOARD: ENERGY CHART
    // ===========================
    const ctxEnergy = document.getElementById('chartEnergy');
    if (ctxEnergy) {
        chartInstances.energy = new Chart(ctxEnergy, {
            type: 'bar',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [
                    {
                        label: 'Grid Listrik',
                        data: [2.1, 1.8, 4.2, 4.8, 5.1, 3.6],
                        backgroundColor: 'rgba(245, 158, 11, 0.8)',
                        borderRadius: 6,
                        barPercentage: 0.7
                    },
                    {
                        label: 'Solar Panel',
                        data: [0, 0, 0.8, 1.4, 1.1, 0.2],
                        backgroundColor: 'rgba(34, 197, 94, 0.8)',
                        borderRadius: 6,
                        barPercentage: 0.7
                    },
                    {
                        label: 'Wind Power',
                        data: [0.3, 0.4, 0.2, 0.5, 0.6, 0.3],
                        backgroundColor: 'rgba(59, 130, 246, 0.8)',
                        borderRadius: 6,
                        barPercentage: 0.7
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => ctx.dataset.label + ': ' + ctx.parsed.y + ' GW' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 }, callback: v => v + ' GW' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // DASHBOARD: INTEGRITY CHART
    // ===========================
    const ctxIntegrity = document.getElementById('chartIntegrity');
    if (ctxIntegrity) {
        chartInstances.integrity = new Chart(ctxIntegrity, {
            type: 'doughnut',
            data: {
                labels: ['Verified', 'Pending', 'Failed'],
                datasets: [{
                    data: [98.7, 1.1, 0.2],
                    backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { usePointStyle: true, padding: 12, font: { size: 11, family: 'Inter' } }
                    }
                }
            }
        });
    }

    // ===========================
    // BLOCKCHAIN: INTEGRITY CHART 2
    // ===========================
    function createIntegrityChart2() {
        const ctx = document.getElementById('chartIntegrity2');
        if (!ctx) return;
        chartInstances.integrity2 = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Verified', 'Pending', 'Failed'],
                datasets: [{
                    data: [99.1, 0.7, 0.2],
                    backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { usePointStyle: true, padding: 12, font: { size: 11, family: 'Inter' } }
                    }
                }
            }
        });
    }

    // ===========================
    // AI ANALYTICS: PERFORMANCE CHART
    // ===========================
    function createAIPerformanceChart() {
        const ctx = document.getElementById('chartAIPerformance');
        if (!ctx) return;
        chartInstances.aiPerf = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5', 'Minggu 6'],
                datasets: [
                    {
                        label: 'Prediksi Lalu Lintas',
                        data: [87, 89, 91, 90, 93, 94],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#6366f1'
                    },
                    {
                        label: 'Prediksi Energi',
                        data: [82, 85, 87, 89, 91, 92],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.05)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#f59e0b'
                    },
                    {
                        label: 'Anomaly Detection',
                        data: [90, 92, 94, 93, 96, 97],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.05)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#ef4444'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => ctx.dataset.label + ': ' + ctx.parsed.y + '%' }
                    }
                },
                scales: {
                    y: {
                        min: 70,
                        max: 100,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 }, callback: v => v + '%' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // TRAFFIC: CORRIDOR CHART
    // ===========================
    function createTrafficCorridorChart() {
        const ctx = document.getElementById('chartTrafficCorridor');
        if (!ctx) return;
        chartInstances.trafficCorridor = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Koridor A\n(Sudirman)', 'Koridor B\n(Thamrin)', 'Koridor C\n(Gatot Subroto)', 'Koridor D\n(Rasuna Said)', 'Koridor E\n(Kuningan)', 'Koridor F\n(Mega Kuningan)'],
                datasets: [{
                    label: 'Level Kepadatan (%)',
                    data: [92, 78, 85, 62, 45, 38],
                    backgroundColor: [
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(239, 68, 68, 0.7)',
                        'rgba(245, 158, 11, 0.7)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(16, 185, 129, 0.8)'
                    ],
                    borderRadius: 8,
                    barPercentage: 0.6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'x',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => 'Kepadatan: ' + ctx.parsed.y + '%' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 }, callback: v => v + '%' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // TRAFFIC: ACCIDENT CHART
    // ===========================
    function createAccidentChart() {
        const ctx = document.getElementById('chartAccident');
        if (!ctx) return;
        chartInstances.accident = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Kecelakaan',
                        data: [42, 38, 35, 30, 25, 22],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#ef4444'
                    },
                    {
                        label: 'Pelanggaran',
                        data: [120, 110, 105, 95, 88, 82],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.05)',
                        borderWidth: 2,
                        borderDash: [5, 3],
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#f59e0b'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // ENERGY: SECTOR CHART
    // ===========================
    function createEnergySectorChart() {
        const ctx = document.getElementById('chartEnergySector');
        if (!ctx) return;
        chartInstances.energySector = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Perumahan', 'Perkantoran', 'Industri', 'Komersial', 'Publik', 'Lainnya'],
                datasets: [{
                    data: [30, 25, 20, 12, 8, 5],
                    backgroundColor: [
                        '#6366f1', '#f59e0b', '#ef4444',
                        '#3b82f6', '#22c55e', '#a855f7'
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '%' }
                    }
                }
            }
        });
    }

    // ===========================
    // ENVIRONMENT: AQI CHART
    // ===========================
    function createAQIChart() {
        const ctx = document.getElementById('chartAQI');
        if (!ctx) return;
        chartInstances.aqi = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'AQI Zona A',
                        data: [58, 52, 48, 45, 43, 42],
                        borderColor: '#22c55e',
                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#22c55e'
                    },
                    {
                        label: 'AQI Zona B',
                        data: [65, 60, 55, 52, 50, 48],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.05)',
                        borderWidth: 2,
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#f59e0b'
                    },
                    {
                        label: 'AQI Zona C',
                        data: [72, 68, 62, 58, 55, 52],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.05)',
                        borderWidth: 2,
                        borderDash: [5, 3],
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#ef4444'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // SAFETY: ZONE CHART
    // ===========================
    function createSafetyZoneChart() {
        const ctx = document.getElementById('chartSafetyZone');
        if (!ctx) return;
        chartInstances.safetyZone = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Zona 1', 'Zona 2', 'Zona 3', 'Zona 4', 'Zona 5', 'Zona 6', 'Zona 7', 'Zona 8'],
                datasets: [
                    {
                        label: 'Pencurian',
                        data: [12, 8, 15, 6, 10, 7, 9, 5],
                        backgroundColor: 'rgba(239, 68, 68, 0.7)',
                        borderRadius: 4,
                        barPercentage: 0.5
                    },
                    {
                        label: 'Vandalisme',
                        data: [5, 3, 8, 4, 6, 2, 4, 3],
                        backgroundColor: 'rgba(245, 158, 11, 0.7)',
                        borderRadius: 4,
                        barPercentage: 0.5
                    },
                    {
                        label: 'Kecelakaan',
                        data: [8, 6, 10, 5, 7, 4, 6, 3],
                        backgroundColor: 'rgba(99, 102, 241, 0.7)',
                        borderRadius: 4,
                        barPercentage: 0.5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // CITIZENS: COMPLAINT CHART
    // ===========================
    function createComplaintChart() {
        const ctx = document.getElementById('chartComplaint');
        if (!ctx) return;
        chartInstances.complaint = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Infrastruktur', 'Sampah', 'Lalu Lintas', 'Air Bersih', 'Lingkungan', 'Lainnya'],
                datasets: [{
                    data: [28, 18, 22, 15, 10, 7],
                    backgroundColor: [
                        '#6366f1', '#22c55e', '#ef4444',
                        '#3b82f6', '#f59e0b', '#a855f7'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { usePointStyle: true, padding: 14, font: { size: 11, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '%' }
                    }
                }
            }
        });
    }

    // ===========================
    // CITIZENS: PERMIT CHART
    // ===========================
    function createPermitChart() {
        const ctx = document.getElementById('chartPermit');
        if (!ctx) return;
        chartInstances.permit = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Izin Bangunan',
                        data: [180, 210, 195, 220, 240, 260],
                        backgroundColor: 'rgba(99, 102, 241, 0.7)',
                        borderRadius: 6,
                        barPercentage: 0.5
                    },
                    {
                        label: 'Izin Usaha',
                        data: [120, 140, 135, 150, 160, 175],
                        backgroundColor: 'rgba(168, 85, 247, 0.7)',
                        borderRadius: 6,
                        barPercentage: 0.5
                    },
                    {
                        label: 'Izin Lainnya',
                        data: [80, 90, 85, 95, 100, 110],
                        backgroundColor: 'rgba(34, 197, 94, 0.7)',
                        borderRadius: 6,
                        barPercentage: 0.5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 14, font: { size: 11, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // REPORTS: PERFORMANCE CHART
    // ===========================
    function createPerformanceChart() {
        const ctx = document.getElementById('chartPerformance');
        if (!ctx) return;
        chartInstances.performance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Lalu Lintas', 'Energi', 'Lingkungan', 'Keamanan', 'Air Bersih', 'Layanan Warga'],
                datasets: [
                    {
                        label: 'Bulan Ini',
                        data: [84, 92, 88, 90, 86, 91],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.15)',
                        borderWidth: 3,
                        pointBackgroundColor: '#6366f1',
                        pointRadius: 5
                    },
                    {
                        label: 'Bulan Lalu',
                        data: [80, 88, 85, 87, 82, 88],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.08)',
                        borderWidth: 2,
                        pointBackgroundColor: '#f59e0b',
                        pointRadius: 4,
                        borderDash: [4, 2]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { font: { family: 'Inter', size: 10 }, stepSize: 20 },
                        pointLabels: { font: { family: 'Inter', size: 11 } },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    }
                }
            }
        });
    }

    // ===========================
    // REPORTS: BUDGET CHART
    // ===========================
    function createBudgetChart() {
        const ctx = document.getElementById('chartBudget');
        if (!ctx) return;
        chartInstances.budget = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Q1 2026', 'Q2 2026', 'Q3 2026 (Pred)', 'Q4 2026 (Pred)'],
                datasets: [
                    {
                        label: 'Anggaran',
                        data: [850, 920, 880, 950],
                        backgroundColor: 'rgba(99, 102, 241, 0.7)',
                        borderRadius: 8,
                        barPercentage: 0.5
                    },
                    {
                        label: 'Realisasi',
                        data: [780, 860, 0, 0],
                        backgroundColor: 'rgba(34, 197, 94, 0.7)',
                        borderRadius: 8,
                        barPercentage: 0.5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleFont: { family: 'Inter', weight: '600' },
                        bodyFont: { family: 'Inter' },
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: { label: ctx => ctx.dataset.label + ': Rp ' + ctx.parsed.y + ' M' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { family: 'Inter', size: 11 }, callback: v => 'Rp ' + v + 'M' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 } }
                    }
                }
            }
        });
    }

    // ===========================
    // BLOCKCHAIN TRANSACTION LIST
    // ===========================
    function generateHash() {
        const chars = '0123456789abcdef';
        let hash = '0x';
        for (let i = 0; i < 12; i++) hash += chars[Math.floor(Math.random() * 16)];
        return hash;
    }

    const txTypes = [
        { type: 'energy', label: 'Energi', icon: '⚡' },
        { type: 'water', label: 'Air', icon: '💧' },
        { type: 'traffic', label: 'Lalu Lintas', icon: '' },
        { type: 'contract', label: 'Smart Contract', icon: '📋' }
    ];

    function renderBcTransactions(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            const txType = txTypes[Math.floor(Math.random() * txTypes.length)];
            const seconds = Math.floor(Math.random() * 300) + 10;
            const timeStr = seconds < 60 ? `${seconds}s lalu` : `${Math.floor(seconds / 60)}m lalu`;

            container.innerHTML += `
                <div class="bc-tx-item">
                    <span class="bc-tx-type ${txType.type}">${txType.icon} ${txType.label}</span>
                    <span class="bc-tx-hash">${generateHash()}...</span>
                    <span class="bc-tx-status"><i class="fas fa-check-circle"></i></span>
                    <span class="bc-tx-time">${timeStr}</span>
                </div>
            `;
        }
    }
    renderBcTransactions('bcTxList');
    renderBcTransactions('bcTxList2');
    setInterval(() => {
        renderBcTransactions('bcTxList');
        renderBcTransactions('bcTxList2');
    }, 15000);

    // ===========================
    // SMART CONTRACTS LIST
    // ===========================
    const contracts = [
        { name: 'Distribusi Energi Otomatis', desc: 'Grid A → Grid B', status: 'active', icon: 'bolt' },
        { name: 'Verifikasi Data Sensor', desc: '842 sensor aktif', status: 'active', icon: 'wifi' },
        { name: 'Pembayaran Tol Digital', desc: '12 gerbang tol', status: 'active', icon: 'road' },
        { name: 'Manajemen Air Bersih', desc: 'Zona 1-8', status: 'active', icon: 'tint' },
        { name: 'Sertifikasi Lingkungan', desc: 'Audit karbon', status: 'pending', icon: 'leaf' },
        { name: 'Supply Chain Sampah', desc: 'Daur ulang tracking', status: 'active', icon: 'recycle' },
        { name: 'Identitas Warga Digital', desc: 'e-KYC terintegrasi', status: 'pending', icon: 'id-card' },
        { name: 'Voting Publik', desc: 'Partisipasi warga', status: 'active', icon: 'vote-yea' }
    ];

    function renderContracts(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = contracts.map(c => `
            <div class="contract-item">
                <div class="contract-icon ${c.status}">
                    <i class="fas fa-${c.icon}"></i>
                </div>
                <div class="contract-info">
                    <h4>${c.name}</h4>
                    <p>${c.desc}</p>
                </div>
                <span class="contract-status ${c.status}">${c.status === 'active' ? '● Aktif' : '◐ Pending'}</span>
            </div>
        `).join('');
    }
    renderContracts('contractList');
    renderContracts('contractList2');

    // ===========================
    // CHART BUTTON TOGGLE
    // ===========================
    document.querySelectorAll('.chart-actions').forEach(group => {
        group.querySelectorAll('.chart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                group.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // ===========================
    // REAL-TIME DATA SIMULATION
    // ===========================
    function simulateRealTimeUpdates() {
        const kpiTraffic = document.getElementById('kpiTraffic');
        const kpiEnergy = document.getElementById('kpiEnergy');
        const kpiWater = document.getElementById('kpiWater');
        const kpiAir = document.getElementById('kpiAir');
        const kpiWaste = document.getElementById('kpiWaste');
        const kpiBC = document.getElementById('kpiBC');

        if (kpiTraffic) kpiTraffic.textContent = (80 + Math.random() * 10).toFixed(1) + '%';
        if (kpiEnergy) kpiEnergy.textContent = (4.2 + Math.random() * 1.5).toFixed(1) + ' GW';
        if (kpiWater) kpiWater.textContent = (90 + Math.random() * 5).toFixed(1) + '%';
        if (kpiAir) kpiAir.textContent = Math.floor(38 + Math.random() * 15);
        if (kpiWaste) kpiWaste.textContent = (75 + Math.random() * 8).toFixed(1) + '%';
        if (kpiBC) kpiBC.textContent = (1284567 + Math.floor(Math.random() * 5)).toLocaleString();

        const latency = document.getElementById('latency');
        if (latency) latency.textContent = Math.floor(8 + Math.random() * 15) + 'ms';
    }
    setInterval(simulateRealTimeUpdates, 5000);

    // ===========================
    // BLOCKCHAIN STATUS
    // ===========================
    const bcStatus = document.getElementById('bcStatus');
    setInterval(() => {
        if (bcStatus) bcStatus.textContent = 'Synced ✓';
    }, 3000);

    // ===========================
    // ANOMALY ACTION BUTTONS
    // ===========================
    document.querySelectorAll('.anomaly-action').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = '✓ Ditindak';
            this.style.background = '#10b981';
            this.style.color = 'white';
            this.style.borderColor = '#10b981';
            this.disabled = true;
        });
    });

    // ===========================
    // RECOMMENDATION APPLY BUTTONS
    // ===========================
    document.querySelectorAll('.rec-apply').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = '✓ Diterapkan';
            this.style.background = '#10b981';
            this.disabled = true;
        });
    });

    // ===========================
    // SEARCH FUNCTIONALITY
    // ===========================
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim().toLowerCase();
                if (query) {
                    alert(`🔍 Mencari "${query}"...\n\nFitur pencarian akan terhubung ke AI Semantic Search.`);
                    this.value = '';
                }
            }
        });
    }

    // ===========================
    // CONSOLE WELCOME
    // ===========================
    console.log('%c🏙️ Smart City Dashboard v3.2.1', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%cAI & Blockchain Powered | 2026', 'font-size: 12px; color: #64748b;');

});
