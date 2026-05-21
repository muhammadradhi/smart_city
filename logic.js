document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // TOAST SYSTEM
    // ===========================
    window.showToast = function(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const icons = { success:'fa-check-circle', error:'fa-times-circle', warning:'fa-exclamation-circle', info:'fa-info-circle' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span><button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    };

    // ===========================
    // MODAL SYSTEM
    // ===========================
    window.openModal = function(title, bodyHtml, footerHtml = '') {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = bodyHtml;
        document.getElementById('modalFooter').innerHTML = footerHtml;
        document.getElementById('modalOverlay').classList.add('show');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function() {
        document.getElementById('modalOverlay').classList.remove('show');
        document.body.style.overflow = '';
    };

    // ===========================
    // PAGE NAVIGATION
    // ===========================
    const navItems = document.querySelectorAll('.nav-item');
    const allPages = document.querySelectorAll('.page-content');

    window.navigateTo = function(pageName) {
        navItems.forEach(n => n.classList.remove('active'));
        const targetNav = document.querySelector(`[data-page="${pageName}"]`);
        if (targetNav) targetNav.classList.add('active');
        allPages.forEach(p => p.classList.add('page-hidden'));
        const targetEl = document.getElementById('page-' + pageName);
        if (targetEl) { targetEl.classList.remove('page-hidden'); window.scrollTo({top:0,behavior:'smooth'}); }
        initPageCharts(pageName);
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(item.dataset.page);
        });
    });

    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && !sidebar.contains(e.target) && e.target !== menuToggle) sidebar.classList.remove('open');
    });

    // ===========================
    // LIVE TIME
    // ===========================
    function updateLiveTime() {
        document.getElementById('liveTime').textContent = new Date().toLocaleTimeString('id-ID', {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    }
    updateLiveTime(); setInterval(updateLiveTime, 1000);

    // ===========================
    // HEADER BUTTONS
    // ===========================
    const notifQuickBtn = document.getElementById('notifQuickBtn');
    const settingsQuickBtn = document.getElementById('settingsQuickBtn');
    const notifPanel = document.getElementById('notifPanel');

    if (notifQuickBtn) {
        notifQuickBtn.addEventListener('click', () => {
            navigateTo('notifications');
        });
    }
    if (settingsQuickBtn) {
        settingsQuickBtn.addEventListener('click', () => navigateTo('settings'));
    }

    document.getElementById('themeToggle').addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
        this.querySelector('i').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
        showToast(isDark ? 'Tema terang diaktifkan' : 'Tema gelap diaktifkan', 'info');
    });

    // ===========================
    // SEARCH
    // ===========================
    document.getElementById('searchInput').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const q = this.value.trim();
            if (q) {
                openModal(' Hasil Pencarian', `
                    <div style="text-align:center;padding:20px;">
                        <i class="fas fa-search" style="font-size:48px;color:var(--accent-primary);margin-bottom:16px;"></i>
                        <h3 style="margin-bottom:8px;">Mencari "${q}"</h3>
                        <p style="color:var(--text-light);">AI Semantic Search menemukan 12 hasil terkait:</p>
                        <div style="text-align:left;margin-top:16px;">
                            <div style="padding:10px;background:var(--bg-primary);border-radius:8px;margin-bottom:8px;cursor:pointer;" onclick="showToast('Membuka laporan lalu lintas...','info');closeModal();">📊 Laporan Kepadatan Lalu Lintas — Relevansi 98%</div>
                            <div style="padding:10px;background:var(--bg-primary);border-radius:8px;margin-bottom:8px;cursor:pointer;" onclick="showToast('Membuka data AI...','info');closeModal();">🧠 AI Prediksi "${q}" — Relevansi 87%</div>
                            <div style="padding:10px;background:var(--bg-primary);border-radius:8px;margin-bottom:8px;cursor:pointer;" onclick="showToast('Membuka blockchain...','info');closeModal();">⛓️ Transaksi Blockchain terkait — Relevansi 72%</div>
                        </div>
                    </div>
                `, '<button class="btn-save" onclick="closeModal()">Tutup</button>');
                this.value = '';
            }
        }
    });

    // ===========================
    // CHART INSTANCES
    // ===========================
    const chartInstances = {};

    function initPageCharts(page) {
        switch(page) {
            case 'ai-analytics': if(!chartInstances.aiPerf) createAIPerformanceChart(); break;
            case 'traffic': if(!chartInstances.trafficCorridor) createTrafficCorridorChart(); if(!chartInstances.accident) createAccidentChart(); break;
            case 'energy': if(!chartInstances.energySector) createEnergySectorChart(); break;
            case 'environment': if(!chartInstances.aqi) createAQIChart(); break;
            case 'public-safety': if(!chartInstances.safetyZone) createSafetyZoneChart(); break;
            case 'citizens': if(!chartInstances.complaint) createComplaintChart(); if(!chartInstances.permit) createPermitChart(); break;
            case 'reports': if(!chartInstances.performance) createPerformanceChart(); if(!chartInstances.budget) createBudgetChart(); break;
            case 'blockchain': if(!chartInstances.integrity2) createIntegrityChart2(); break;
        }
    }

    // ===========================
    // SPARKLINES
    // ===========================
    function createSparkline(id, data, color) {
        const ctx = document.getElementById(id); if(!ctx) return;
        new Chart(ctx, { type:'line', data:{ labels:data.map((_,i)=>i), datasets:[{ data, borderColor:color, borderWidth:2, fill:true, backgroundColor:color+'15', pointRadius:0, tension:0.4 }] },
            options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{x:{display:false},y:{display:false}} } });
    }
    createSparkline('sparkTraffic',[82,85,80,88,84,86,84.2],'#ef4444');
    createSparkline('sparkEnergy',[5.2,5.0,4.9,5.1,4.8,4.9,4.8],'#f59e0b');
    createSparkline('sparkWater',[94,93,92,93,91,92,92.5],'#3b82f6');
    createSparkline('sparkAir',[55,50,48,45,43,44,42],'#22c55e');
    createSparkline('sparkWaste',[70,72,74,75,76,77,78.3],'#a855f7');
    createSparkline('sparkBC',[1280000,1281000,1282000,1283000,1283500,1284000,1284567],'#6366f1');

    // ===========================
    // DASHBOARD CHARTS
    // ===========================
    const chartData7d = { labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'], actual:[72,68,75,80,92,55,45], predicted:[74,70,73,78,95,58,42] };
    const chartData30d = { labels:Array.from({length:30},(_,i)=>i+1), actual:Array.from({length:30},()=>Math.floor(50+Math.random()*40)), predicted:Array.from({length:30},()=>Math.floor(48+Math.random()*42)) };
    const chartData90d = { labels:Array.from({length:12},(_,i)=>`Minggu ${i+1}`), actual:Array.from({length:12},()=>Math.floor(55+Math.random()*35)), predicted:Array.from({length:12},()=>Math.floor(52+Math.random()*38)) };

    const ctxDensity = document.getElementById('chartDensity');
    if(ctxDensity) {
        chartInstances.density = new Chart(ctxDensity, {
            type:'line', data:{ labels:chartData7d.labels, datasets:[
                { label:'Aktual', data:chartData7d.actual, borderColor:'#6366f1', backgroundColor:'rgba(99,102,241,0.1)', borderWidth:3, fill:true, tension:0.4, pointRadius:4, pointBackgroundColor:'#6366f1' },
                { label:'AI Prediksi', data:chartData7d.predicted, borderColor:'#06b6d4', backgroundColor:'rgba(6,182,212,0.05)', borderWidth:2, borderDash:[8,4], fill:true, tension:0.4, pointRadius:3, pointBackgroundColor:'#06b6d4' }
            ]},
            options:{ responsive:true, maintainAspectRatio:false, interaction:{intersect:false,mode:'index'},
                plugins:{ legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}}, tooltip:{backgroundColor:'#1e293b',titleFont:{family:'Inter',weight:'600'},bodyFont:{family:'Inter'},padding:12,cornerRadius:8} },
                scales:{ y:{beginAtZero:true,max:100,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11},callback:v=>v+'%'}}, x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}} } }
        });
    }

    window.changeChartRange = function(btn, days) {
        document.querySelectorAll('.chart-actions .chart-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const dataMap = {7:chartData7d, 30:chartData30d, 90:chartData90d};
        const d = dataMap[days];
        chartInstances.density.data.labels = d.labels;
        chartInstances.density.data.datasets[0].data = d.actual;
        chartInstances.density.data.datasets[1].data = d.predicted;
        chartInstances.density.update('active');
        showToast(`Menampilkan data ${days} hari`, 'info');
    };

    const ctxEnergy = document.getElementById('chartEnergy');
    if(ctxEnergy) {
        chartInstances.energy = new Chart(ctxEnergy, {
            type:'bar', data:{ labels:['00:00','04:00','08:00','12:00','16:00','20:00'], datasets:[
                { label:'Grid Listrik', data:[2.1,1.8,4.2,4.8,5.1,3.6], backgroundColor:'rgba(245,158,11,0.8)', borderRadius:6 },
                { label:'Solar Panel', data:[0,0,0.8,1.4,1.1,0.2], backgroundColor:'rgba(34,197,94,0.8)', borderRadius:6 },
                { label:'Wind Power', data:[0.3,0.4,0.2,0.5,0.6,0.3], backgroundColor:'rgba(59,130,246,0.8)', borderRadius:6 }
            ]},
            options:{ responsive:true, maintainAspectRatio:false, interaction:{intersect:false,mode:'index'},
                plugins:{ legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}}, tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8,callbacks:{label:ctx=>ctx.dataset.label+': '+ctx.parsed.y+' GW'}} },
                scales:{ y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11},callback:v=>v+' GW'}}, x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}} } }
        });
    }

    const ctxIntegrity = document.getElementById('chartIntegrity');
    if(ctxIntegrity) {
        chartInstances.integrity = new Chart(ctxIntegrity, {
            type:'doughnut', data:{ labels:['Verified','Pending','Failed'], datasets:[{ data:[98.7,1.1,0.2], backgroundColor:['#10b981','#f59e0b','#ef4444'], borderWidth:0, hoverOffset:8 }] },
            options:{ responsive:true, maintainAspectRatio:false, cutout:'72%', plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:12,font:{size:11,family:'Inter'}}}} }
        });
    }

    // ===========================
    // KPI DETAIL MODAL
    // ===========================
    window.openKpiDetail = function(type) {
        const details = {
            traffic: { title:'🚗 Detail Lalu Lintas', body:`
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;">
                        <div style="font-size:28px;font-weight:800;color:#ef4444;">84.2%</div><div style="font-size:12px;color:var(--text-light);">Kepadatan Rata-rata</div>
                    </div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;">
                        <div style="font-size:28px;font-weight:800;color:#22c55e;">12</div><div style="font-size:12px;color:var(--text-light);">Jalan Ramai</div>
                    </div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;">
                        <div style="font-size:28px;font-weight:800;color:#3b82f6;">156</div><div style="font-size:12px;color:var(--text-light);">Sinyal Aktif</div>
                    </div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;">
                        <div style="font-size:28px;font-weight:800;color:#f59e0b;">22 min</div><div style="font-size:12px;color:var(--text-light);">Avg Delay</div>
                    </div>
                </div>
                <h4 style="margin-bottom:8px;">Persimpangan Padat:</h4>
                <div style="display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(239,68,68,0.1);border-radius:6px;font-size:13px;"><span>Jl. Sudirman × Thamrin</span><span style="font-weight:700;color:#ef4444;">96%</span></div>
                    <div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(245,158,11,0.1);border-radius:6px;font-size:13px;"><span>Jl. Gatot Subroto × Semanggi</span><span style="font-weight:700;color:#f59e0b;">82%</span></div>
                    <div style="display:flex;justify-content:space-between;padding:8px 12px;background:rgba(245,158,11,0.1);border-radius:6px;font-size:13px;"><span>Jl. Rasuna Said × Kuningan</span><span style="font-weight:700;color:#f59e0b;">78%</span></div>
                </div>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#3b82f6;" onclick="showToast(\'Membuka monitoring real-time...\');closeModal();">Lihat Real-Time</button>' },
            energy: { title:' Detail Energi', body:`
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#f59e0b;">4.8 GW</div><div style="font-size:12px;color:var(--text-light);">Total Konsumsi</div></div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#22c55e;">1.2 GW</div><div style="font-size:12px;color:var(--text-light);">Solar Output</div></div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#3b82f6;">94.2%</div><div style="font-size:12px;color:var(--text-light);">Efisiensi Grid</div></div>
                </div>
                <p style="color:var(--text-light);font-size:13px;">AI Load Balancing aktif — 8% beban dialihkan ke solar panel secara otomatis.</p>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button>' },
            water: { title:'💧 Detail Distribusi Air', body:`
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#3b82f6;">92.5%</div><div style="font-size:12px;color:var(--text-light);">Distribusi Efisien</div></div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#ef4444;">1.8%</div><div style="font-size:12px;color:var(--text-light);">Loss Rate</div></div>
                </div>
                <p style="color:var(--text-light);font-size:13px;">⚠️ Kebocoran terdeteksi di Zona 7 — pipa utama tekanan turun 40%.</p>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button>' },
            air: { title:'🌬️ Detail Kualitas Udara', body:`
                <div style="text-align:center;padding:20px;margin-bottom:16px;">
                    <div style="font-size:48px;font-weight:800;color:#22c55e;">42</div>
                    <div style="font-size:14px;color:var(--text-light);">AQI — Baik</div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
                    <div style="padding:12px;background:var(--bg-primary);border-radius:8px;text-align:center;font-size:13px;"><strong>PM2.5</strong><br>18 μg/m³</div>
                    <div style="padding:12px;background:var(--bg-primary);border-radius:8px;text-align:center;font-size:13px;"><strong>PM10</strong><br>32 μg/m³</div>
                    <div style="padding:12px;background:var(--bg-primary);border-radius:8px;text-align:center;font-size:13px;"><strong>CO₂</strong><br>410 ppm</div>
                </div>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button>' },
            waste: { title:'♻️ Detail Pengelolaan Sampah', body:`
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#a855f7;">78.3%</div><div style="font-size:12px;color:var(--text-light);">Terdaur Ulang</div></div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#22c55e;">1,247</div><div style="font-size:12px;color:var(--text-light);">Kontainer IoT</div></div>
                </div>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button>' },
            blockchain: { title:'⛓️ Detail Blockchain', body:`
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#6366f1;">1,284,567</div><div style="font-size:12px;color:var(--text-light);">Total Blocks</div></div>
                    <div style="padding:16px;background:var(--bg-primary);border-radius:8px;text-align:center;"><div style="font-size:24px;font-weight:800;color:#10b981;">2.4 TH/s</div><div style="font-size:12px;color:var(--text-light);">Hash Rate</div></div>
                </div>
                <p style="color:var(--text-light);font-size:13px;">Semua data kota diverifikasi melalui blockchain. 0 data corruption terdeteksi.</p>`, footer:'<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#f59e0b;" onclick="navigateTo(\'blockchain\');closeModal();">Buka Explorer</button>' }
        };
        if(details[type]) openModal(details[type].title, details[type].body, details[type].footer);
    };

    // ===========================
    // AI INSIGHT DETAIL
    // ===========================
    window.showAiInsightDetail = function() {
        openModal('🤖 AI Insight Detail', `
            <div style="padding:8px 0;">
                <h4 style="margin-bottom:12px;">Prediksi Kepadatan Lalu Lintas</h4>
                <div style="background:var(--bg-primary);padding:16px;border-radius:8px;margin-bottom:12px;">
                    <p style="font-size:13px;color:var(--text-secondary);line-height:1.7;">Model Neural Network v3.2 menganalisis data historis 2 tahun dari 842 sensor lalu lintas. Puncak kepadatan diprediksi terjadi pada:</p>
                    <ul style="margin-top:12px;padding-left:20px;font-size:13px;color:var(--text-secondary);line-height:2;">
                        <li><strong>Jumat 17:00-19:00</strong> — Koridor A (92%)</li>
                        <li><strong>Kamis 07:30-09:00</strong> — Koridor B (85%)</li>
                        <li><strong>Rabu 17:00-18:30</strong> — Koridor C (80%)</li>
                    </ul>
                </div>
                <div style="background:rgba(6,182,212,0.06);padding:14px;border-radius:8px;border-left:3px solid #06b6d4;">
                    <p style="font-size:13px;"><strong>💡 Rekomendasi:</strong> Aktifkan adaptive traffic signal di 12 persimpangan utama. Potensi pengurangan kemacetan: 18%.</p>
                </div>
            </div>
        `, '<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#10b981;" onclick="showToast(\'Rekomendasi AI diterapkan!\',\'success\');closeModal();">Terapkan Rekomendasi</button>');
    };

    // ===========================
    // BLOCKCHAIN TRANSACTIONS
    // ===========================
    function generateHash() { const c='0123456789abcdef'; let h='0x'; for(let i=0;i<12;i++)h+=c[Math.floor(Math.random()*16)]; return h; }
    const txTypes = [{type:'energy',label:'Energi',icon:'⚡'},{type:'water',label:'Air',icon:'💧'},{type:'traffic',label:'Lalu Lintas',icon:'🚗'},{type:'contract',label:'Smart Contract',icon:'📋'}];

    function renderBcTx(containerId) {
        const c = document.getElementById(containerId); if(!c) return;
        c.innerHTML = '';
        for(let i=0;i<8;i++) {
            const t = txTypes[Math.floor(Math.random()*txTypes.length)];
            const sec = Math.floor(Math.random()*300)+10;
            const ts = sec<60?`${sec}s lalu`:`${Math.floor(sec/60)}m lalu`;
            c.innerHTML += `<div class="bc-tx-item" onclick="showTxDetail('${generateHash()}', '${t.label}')"><span class="bc-tx-type ${t.type}">${t.icon} ${t.label}</span><span class="bc-tx-hash">${generateHash()}...</span><span class="bc-tx-status"><i class="fas fa-check-circle"></i></span><span class="bc-tx-time">${ts}</span></div>`;
        }
    }
    renderBcTx('bcTxList'); renderBcTx('bcTxList2');
    setInterval(()=>{renderBcTx('bcTxList');renderBcTx('bcTxList2');},15000);

    window.showTxDetail = function(hash, type) {
        openModal('⛓️ Detail Transaksi', `
            <div style="display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
                    <span style="color:var(--text-light);font-size:13px;">Hash</span>
                    <code style="font-size:12px;color:var(--accent-primary);background:rgba(99,102,241,0.06);padding:4px 8px;border-radius:4px;">${hash}</code>
                </div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
                    <span style="color:var(--text-light);font-size:13px;">Tipe</span><span style="font-size:13px;font-weight:600;">${type}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
                    <span style="color:var(--text-light);font-size:13px;">Block</span><span style="font-size:13px;font-weight:600;">#1,284,567</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
                    <span style="color:var(--text-light);font-size:13px;">Timestamp</span><span style="font-size:13px;">${new Date().toLocaleString('id-ID')}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;">
                    <span style="color:var(--text-light);font-size:13px;">Status</span><span style="font-size:13px;color:#10b981;font-weight:600;"><i class="fas fa-check-circle"></i> Confirmed (12 blocks)</span>
                </div>
            </div>
        `, '<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#3b82f6;" onclick="showToast(\'Verifikasi blockchain berhasil!\',\'success\');closeModal();"><i class="fas fa-check"></i> Verifikasi</button>');
    };

    // ===========================
    // SMART CONTRACTS
    // ===========================
    const contracts = [
        {name:'Distribusi Energi Otomatis',desc:'Grid A → Grid B',status:'active',icon:'bolt'},
        {name:'Verifikasi Data Sensor',desc:'842 sensor aktif',status:'active',icon:'wifi'},
        {name:'Pembayaran Tol Digital',desc:'12 gerbang tol',status:'active',icon:'road'},
        {name:'Manajemen Air Bersih',desc:'Zona 1-8',status:'active',icon:'tint'},
        {name:'Sertifikasi Lingkungan',desc:'Audit karbon',status:'pending',icon:'leaf'},
        {name:'Supply Chain Sampah',desc:'Daur ulang tracking',status:'active',icon:'recycle'},
        {name:'Identitas Warga Digital',desc:'e-KYC terintegrasi',status:'pending',icon:'id-card'},
        {name:'Voting Publik',desc:'Partisipasi warga',status:'active',icon:'vote-yea'}
    ];
    function renderContracts(cid) {
        const c = document.getElementById(cid); if(!c) return;
        c.innerHTML = contracts.map(co => `<div class="contract-item" onclick="showContractDetail('${co.name}')"><div class="contract-icon ${co.status}"><i class="fas fa-${co.icon}"></i></div><div class="contract-info"><h4>${co.name}</h4><p>${co.desc}</p></div><span class="contract-status ${co.status}">${co.status==='active'?'● Aktif':' Pending'}</span></div>`).join('');
    }
    renderContracts('contractList'); renderContracts('contractList2');

    window.showContractDetail = function(name) {
        openModal(' Detail Smart Contract', `
            <div style="display:flex;flex-direction:column;gap:12px;">
                <h4 style="margin-bottom:4px;">${name}</h4>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><span style="color:var(--text-light);font-size:13px;">Status</span><span style="font-size:13px;color:#10b981;font-weight:600;">Aktif</span></div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><span style="color:var(--text-light);font-size:13px;">Address</span><code style="font-size:12px;color:var(--accent-primary);">0x7a3f...8b2c</code></div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><span style="color:var(--text-light);font-size:13px;">Deployed</span><span style="font-size:13px;">15 Jan 2026</span></div>
                <div style="display:flex;justify-content:space-between;padding:10px 0;"><span style="color:var(--text-light);font-size:13px;">Executions</span><span style="font-size:13px;font-weight:600;">12,847 kali</span></div>
            </div>
        `, '<button class="btn-save" onclick="closeModal()">Tutup</button>');
    };

    // ===========================
    // AI PREDICTION DETAIL
    // ===========================
    window.showPredictionDetail = function(idx) {
        const preds = [
            {title:'Kemacetan Besok',desc:'AI Neural Network menganalisis pola 2 tahun terakhir dan memprediksi kemacetan 78% di koridor A (Jl. Sudirman-Thamrin) antara 07:00-09:00.',action:'Aktifkan Adaptive Signal'},
            {title:'Lonjakan Energi',desc:'Model regresi memprediksi konsumsi naik 15% pada Sabtu-Minggu. Load balancing otomatis telah disiapkan.',action:'Aktifkan Load Balancing'},
            {title:'Cuaca Ekstrem',desc:'Analisis data BMKG + sensor lokal menunjukkan potensi hujan deras dalam 3 hari. Sistem drainase perlu disiagakan.',action:'Siagakan Drainase'},
            {title:'Kapasitas RS',desc:'Prediksi model time-series menunjukkan RS Umum mencapai 90% kapasitas pada akhir pekan.',action:'Aktifkan Protokol Darurat'}
        ];
        const p = preds[idx];
        openModal(`🧠 ${p.title}`, `<p style="font-size:14px;color:var(--text-secondary);line-height:1.7;">${p.desc}</p><div style="margin-top:16px;padding:14px;background:rgba(6,182,212,0.06);border-radius:8px;border-left:3px solid #06b6d4;"><p style="font-size:13px;"><strong>💡 Aksi:</strong> ${p.action}</p></div>`, '<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#10b981;" onclick="showToast(\'Aksi AI diterapkan!\',\'success\');closeModal();">Terapkan</button>');
    };

    // ===========================
    // ANOMALY INVESTIGATION
    // ===========================
    window.investigateAnomaly = function(btn, title, location) {
        btn.textContent = '✓ Ditindak'; btn.style.background='#10b981'; btn.style.color='#fff'; btn.style.borderColor='#10b981'; btn.disabled=true;
        openModal(`🔍 Investigasi: ${title}`, `
            <div style="display:flex;flex-direction:column;gap:12px;">
                <div style="padding:14px;background:rgba(239,68,68,0.06);border-radius:8px;border-left:3px solid #ef4444;">
                    <p style="font-size:13px;"><strong>⚠️ Anomali Terdeteksi</strong><br>${title} di ${location}</p>
                </div>
                <h4 style="margin-bottom:8px;">Langkah Investigasi:</h4>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox" checked> Cek sensor terkait</label>
                    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox" checked> Analisis data historis</label>
                    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox"> Kirim tim lapangan</label>
                    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox"> Buat laporan insiden</label>
                </div>
            </div>
        `, '<button class="btn-save" onclick="closeModal()">Tutup</button><button class="btn-save" style="background:#ef4444;" onclick="showToast(\'Laporan insiden dibuat!\',\'warning\');closeModal();">Buat Laporan</button>');
        showToast(`Investigasi dimulai untuk ${title}`, 'warning');
    };

    // ===========================
    // RECOMMENDATION APPLY
    // ===========================
    window.applyRecommendation = function(btn, name) {
        openModal('✅ Terapkan Rekomendasi AI', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-lightbulb" style="font-size:48px;color:#f59e0b;margin-bottom:16px;"></i>
                <h3 style="margin-bottom:8px;">${name}</h3>
                <p style="color:var(--text-light);font-size:14px;margin-bottom:16px;">Apakah Anda yakin ingin menerapkan rekomendasi AI ini?</p>
                <div style="background:var(--bg-primary);padding:14px;border-radius:8px;font-size:13px;text-align:left;">
                    <p>📊 <strong>Dampak Estimasi:</strong> 18% pengurangan kemacetan</p>
                    <p>⏱️ <strong>Waktu Implementasi:</strong> 2-4 jam</p>
                    <p>🔄 <strong>Rollback:</strong> Tersedia dalam 24 jam</p>
                </div>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" style="background:#10b981;" onclick="confirmApplyRec(this,'${name}')"><i class="fas fa-check"></i> Ya, Terapkan</button>`);
    };

    window.confirmApplyRec = function(btn, name) {
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menerapkan...';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Diterapkan!';
            btn.style.background = '#10b981';
            setTimeout(() => { closeModal(); showToast(`${name} berhasil diterapkan!`, 'success'); }, 800);
        }, 1500);
    };

    // ===========================
    // NOTIFICATION CENTER
    // ===========================
    const notifData = [
        {type:'ai',icon:'fa-brain',title:'Anomali Lalu Lintas Terdeteksi',desc:'AI Neural Network mendeteksi pola anomali di persimpangan Jl. Sudirman-Thamrin. Kepadatan meningkat 45% dalam 10 menit terakhir.',time:'2 menit lalu',tag:'AI',tagClass:'ai',unread:true},
        {type:'bc',icon:'fa-link',title:'Smart Contract #4821 Divalidasi',desc:'Kontrak distribusi energi otomatis antara Grid A dan Grid B berhasil dieksekusi. 12 transaksi tercatat.',time:'5 menit lalu',tag:'Blockchain',tagClass:'bc',unread:true},
        {type:'alert',icon:'fa-exclamation-triangle',title:'Kebocoran Air Zona 7',desc:'Sensor tekanan pipa utama menunjukkan penurunan 40%. AI memprediksi kemungkinan kebocoran.',time:'8 menit lalu',tag:'Alert',tagClass:'alert',unread:true},
        {type:'system',icon:'fa-server',title:'Server Monitoring Update',desc:'Semua 24 node blockchain beroperasi normal. Uptime 99.97% dalam 30 hari.',time:'15 menit lalu',tag:'System',tagClass:'system',unread:true},
        {type:'ai',icon:'fa-brain',title:'Prediksi Lonjakan Energi',desc:'Model AI memprediksi konsumsi naik 15% pada hari Sabtu. Load balancing disiapkan.',time:'23 menit lalu',tag:'AI',tagClass:'ai',unread:true},
        {type:'bc',icon:'fa-link',title:'Block #1,284,567 Mined',desc:'Block baru berhasil ditambahkan. 142 transaksi divalidasi.',time:'30 menit lalu',tag:'Blockchain',tagClass:'bc',unread:false},
        {type:'system',icon:'fa-wifi',title:'Sensor IoT Maintenance',desc:'89 sensor dalam antrian maintenance. 12 sensor offline di Zona 5.',time:'45 menit lalu',tag:'System',tagClass:'system',unread:false},
        {type:'alert',icon:'fa-exclamation-triangle',title:'Konsumsi Energi Abnormal',desc:'Gedung Perkantoran B — lonjakan 300% dari baseline.',time:'1 jam lalu',tag:'Alert',tagClass:'alert',unread:false},
    ];

    function renderNotifications(filter='all') {
        const container = document.getElementById('notifCenterList');
        const emptyState = document.getElementById('notifCenterEmpty');
        if(!container) return;
        const filtered = filter==='all' ? notifData : notifData.filter(n=>n.type===filter);
        if(filtered.length===0) { container.innerHTML=''; emptyState.style.display='block'; return; }
        emptyState.style.display='none';
        container.innerHTML = filtered.map(n => `
            <div class="notif-center-item ${n.unread?'unread':''}" data-type="${n.type}">
                <div class="notif-center-icon ${n.type}"><i class="fas ${n.icon}"></i></div>
                <div class="notif-center-content">
                    <h4>${n.title}</h4><p>${n.desc}</p>
                    <div class="notif-center-meta"><span><i class="fas fa-clock"></i> ${n.time}</span><span class="notif-tag ${n.tagClass}">${n.tag}</span></div>
                </div>
                <div class="notif-center-actions">
                    <button class="mark-read-btn" title="Tandai Dibaca" onclick="markNotifRead(this)"><i class="fas fa-check"></i></button>
                    <button class="delete-btn" title="Hapus" onclick="deleteNotif(this)"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }
    renderNotifications();

    document.querySelectorAll('.notif-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.notif-tab').forEach(t=>t.classList.remove('active'));
            this.classList.add('active');
            renderNotifications(this.dataset.filter);
        });
    });

    window.markNotifRead = function(btn) {
        const item = btn.closest('.notif-center-item');
        item.classList.remove('unread'); item.style.borderLeft='3px solid transparent';
        updateNotifCount(); showToast('Notifikasi ditandai dibaca', 'success');
    };
    window.deleteNotif = function(btn) {
        const item = btn.closest('.notif-center-item');
        item.style.opacity='0'; item.style.transform='translateX(20px)';
        setTimeout(()=>item.remove(),300);
        setTimeout(()=>{ if(document.querySelectorAll('.notif-center-item').length===0) document.getElementById('notifCenterEmpty').style.display='block'; updateNotifCount(); },350);
        showToast('Notifikasi dihapus', 'info');
    };
    window.markAllRead = function() {
        document.querySelectorAll('.notif-center-item.unread').forEach(item=>{item.classList.remove('unread');item.style.borderLeft='3px solid transparent';});
        updateNotifCount(); showToast('Semua notifikasi ditandai dibaca', 'success');
    };
    window.clearAllNotifications = function() {
        const items = document.querySelectorAll('.notif-center-item');
        items.forEach((item,i)=>{setTimeout(()=>{item.style.opacity='0';item.style.transform='translateX(20px)';setTimeout(()=>item.remove(),300);},i*50);});
        setTimeout(()=>{document.getElementById('notifCenterEmpty').style.display='block';updateNotifCount();},items.length*50+300);
        showToast('Semua notifikasi dihapus', 'info');
    };

    function updateNotifCount() {
        const count = document.querySelectorAll('.notif-center-item.unread').length;
        const badge = document.getElementById('notifBadgeCount');
        const headerCount = document.getElementById('headerNotifCount');
        if(badge) { badge.textContent = count; badge.style.display = count > 0 ? '' : 'none'; }
        if(headerCount) { headerCount.textContent = count; headerCount.style.display = count > 0 ? '' : 'none'; }
    }

    // ===========================
    // SETTINGS
    // ===========================
    document.querySelectorAll('.settings-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.settings-nav-item').forEach(n=>n.classList.remove('active'));
            this.classList.add('active');
            const target = this.dataset.settings;
            document.querySelectorAll('.settings-panel').forEach(p=>p.classList.remove('active'));
            document.getElementById('settings-'+target)?.classList.add('active');
        });
    });

    const updateInterval = document.getElementById('updateInterval');
    const updateIntervalValue = document.getElementById('updateIntervalValue');
    if(updateInterval) updateInterval.addEventListener('input', function(){ updateIntervalValue.textContent = this.value + ' detik'; });

    const aiThreshold = document.getElementById('aiThreshold');
    const aiThresholdValue = document.getElementById('aiThresholdValue');
    if(aiThreshold) aiThreshold.addEventListener('input', function(){ aiThresholdValue.textContent = this.value + '%'; });

    const fontSize = document.getElementById('fontSize');
    const fontSizeValue = document.getElementById('fontSizeValue');
    if(fontSize) fontSize.addEventListener('input', function(){ fontSizeValue.textContent = this.value+'px'; document.body.style.fontSize = this.value+'px'; });

    document.querySelectorAll('.theme-option input').forEach(radio => {
        radio.addEventListener('change', function() {
            if(this.value==='dark'){document.documentElement.setAttribute('data-theme','dark');showToast('Tema gelap diaktifkan','info');}
            else if(this.value==='light'){document.documentElement.setAttribute('data-theme','light');showToast('Tema terang diaktifkan','info');}
            else { if(window.matchMedia('(prefers-color-scheme:dark)').matches) document.documentElement.setAttribute('data-theme','dark'); else document.documentElement.setAttribute('data-theme','light'); showToast('Tema auto diaktifkan','info'); }
        });
    });

    window.changeAccentColor = function(color, btn) {
        document.documentElement.style.setProperty('--accent-primary', color);
        document.querySelectorAll('.color-option').forEach(c=>c.classList.remove('active'));
        btn.classList.add('active');
        showToast(`Warna aksen diubah`, 'success');
    };

    window.saveSettings = function(section) {
        showToast(`Pengaturan ${section} berhasil disimpan!`, 'success');
    };

    window.copyApiKey = function() {
        navigator.clipboard?.writeText('sk-sc-xxxxxxxxxxxxxxxxxxxxxxxxxxxx').then(()=>{
            const btn = event.target.closest('.btn-copy');
            btn.innerHTML='<i class="fas fa-check"></i> Copied!';
            setTimeout(()=>{btn.innerHTML='<i class="fas fa-copy"></i> Copy';},2000);
            showToast('API Key disalin!', 'success');
        });
    };

    window.revokeSession = function(btn) {
        const session = btn.closest('.session-item');
        session.style.opacity='0'; session.style.transform='translateX(20px)';
        setTimeout(()=>session.remove(),300);
        showToast('Sesi dicabut', 'warning');
    };

    window.connectIntegration = function(btn, name, provider) {
        btn.textContent = 'Connecting...'; btn.disabled = true;
        setTimeout(()=>{
            btn.textContent='Connected ✓'; btn.style.background='#10b981';
            const item = btn.closest('.integration-item');
            item.classList.add('connected');
            item.querySelector('.integration-status')?.remove();
            item.querySelector('.integration-info p').textContent = provider + ' — Connected';
            const status = document.createElement('span');
            status.className='integration-status connected'; status.textContent='● Connected';
            btn.replaceWith(status);
            showToast(`${name} berhasil terhubung!`, 'success');
        }, 2000);
    };

    window.performBackup = function() {
        openModal('💾 Backup Data', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-database" style="font-size:48px;color:var(--accent-primary);margin-bottom:16px;"></i>
                <h3>Melakukan Backup...</h3>
                <p style="color:var(--text-light);margin-top:8px;">Backup data 2.4TB ke cloud storage</p>
                <div style="margin-top:20px;height:8px;background:var(--border);border-radius:4px;overflow:hidden;">
                    <div id="backupProgress" style="height:100%;background:var(--accent-primary);border-radius:4px;width:0%;transition:width 0.3s;"></div>
                </div>
                <p id="backupPercent" style="margin-top:8px;font-weight:600;font-size:14px;">0%</p>
            </div>
        `, '');
        let progress = 0;
        const interval = setInterval(()=>{
            progress += Math.random()*15+5;
            if(progress>=100) { progress=100; clearInterval(interval);
                setTimeout(()=>{ closeModal(); showToast('Backup berhasil! 2.4TB data tersimpan.', 'success'); document.getElementById('lastBackup').textContent='Baru saja'; },500);
            }
            document.getElementById('backupProgress').style.width=progress+'%';
            document.getElementById('backupPercent').textContent=Math.floor(progress)+'%';
        },300);
    };

    window.exportData = function() {
        openModal('📤 Export Data', `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div style="padding:20px;background:var(--bg-primary);border-radius:8px;text-align:center;cursor:pointer;" onclick="showToast('Export CSV dimulai...','info');closeModal();">
                    <i class="fas fa-file-csv" style="font-size:32px;color:#22c55e;margin-bottom:8px;"></i>
                    <div style="font-weight:600;font-size:14px;">CSV</div>
                </div>
                <div style="padding:20px;background:var(--bg-primary);border-radius:8px;text-align:center;cursor:pointer;" onclick="showToast('Export JSON dimulai...','info');closeModal();">
                    <i class="fas fa-file-code" style="font-size:32px;color:#3b82f6;margin-bottom:8px;"></i>
                    <div style="font-weight:600;font-size:14px;">JSON</div>
                </div>
                <div style="padding:20px;background:var(--bg-primary);border-radius:8px;text-align:center;cursor:pointer;" onclick="showToast('Export Excel dimulai...','info');closeModal();">
                    <i class="fas fa-file-excel" style="font-size:32px;color:#10b981;margin-bottom:8px;"></i>
                    <div style="font-weight:600;font-size:14px;">Excel</div>
                </div>
                <div style="padding:20px;background:var(--bg-primary);border-radius:8px;text-align:center;cursor:pointer;" onclick="showToast('Export PDF dimulai...','info');closeModal();">
                    <i class="fas fa-file-pdf" style="font-size:32px;color:#ef4444;margin-bottom:8px;"></i>
                    <div style="font-weight:600;font-size:14px;">PDF</div>
                </div>
            </div>
        `, '<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button>');
    };

    window.confirmDeleteOldData = function() {
        openModal('⚠️ Hapus Data Lama', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-exclamation-triangle" style="font-size:48px;color:#ef4444;margin-bottom:16px;"></i>
                <h3 style="color:#ef4444;">Peringatan!</h3>
                <p style="color:var(--text-light);margin-top:8px;">Data older than 90 hari akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.</p>
                <div style="margin-top:16px;padding:14px;background:rgba(239,68,68,0.06);border-radius:8px;">
                    <p style="font-size:13px;"> <strong>Estimasi:</strong> 340GB data akan dihapus</p>
                    <p style="font-size:13px;">️ <strong>Waktu:</strong> ±15 menit</p>
                </div>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" style="background:#ef4444;" onclick="showToast('Data lama berhasil dihapus!','success');closeModal();"><i class="fas fa-trash"></i> Ya, Hapus</button>`);
    };

    // ===========================
    // REPORTS
    // ===========================
    window.generateReport = function(type) {
        const labels = {pdf:'PDF',excel:'Excel',print:'Cetak',email:'Email'};
        showToast(`Membuat laporan ${labels[type]}...`, 'info');
        setTimeout(()=>showToast(`Laporan ${labels[type]} berhasil dibuat!`, 'success'), 2000);
    };

    // ===========================
    // PROFILE
    // ===========================
    window.editProfile = function() {
        openModal('✏️ Edit Profile', `
            <div style="display:flex;flex-direction:column;gap:16px;">
                <div><h4 style="margin-bottom:6px;font-size:13px;">Nama Lengkap</h4><input class="setting-input" id="editName" value="Budi Santoso, S.T., M.T."></div>
                <div><h4 style="margin-bottom:6px;font-size:13px;">Email</h4><input class="setting-input" id="editEmail" value="budi.santoso@smartcity.go.id" type="email"></div>
                <div><h4 style="margin-bottom:6px;font-size:13px;">Telepon</h4><input class="setting-input" id="editPhone" value="+62 812-3456-7890" type="tel"></div>
                <div><h4 style="margin-bottom:6px;font-size:13px;">Jabatan</h4><input class="setting-input" id="editTitle" value="Kepala Bidang Smart City"></div>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" onclick="saveProfile()"><i class="fas fa-save"></i> Simpan</button>`);
    };

    window.saveProfile = function() {
        const name = document.getElementById('editName').value;
        const phone = document.getElementById('editPhone').value;
        document.getElementById('profileDisplayName').textContent = name.split(',')[0];
        document.getElementById('profileFullName').textContent = name;
        document.getElementById('profilePhone').textContent = phone;
        document.getElementById('profileAvatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name.split(',')[0])}&background=6366f1&color=fff&size=120`;
        closeModal();
        showToast('Profile berhasil diperbarui!', 'success');
    };

    window.changePassword = function() {
        openModal('🔑 Ubah Password', `
            <div style="display:flex;flex-direction:column;gap:16px;">
                <div><h4 style="margin-bottom:6px;font-size:13px;">Password Saat Ini</h4><input class="setting-input" id="oldPass" type="password" placeholder="Masukkan password saat ini"></div>
                <div><h4 style="margin-bottom:6px;font-size:13px;">Password Baru</h4><input class="setting-input" id="newPass2" type="password" placeholder="Masukkan password baru"></div>
                <div><h4 style="margin-bottom:6px;font-size:13px;">Konfirmasi Password</h4><input class="setting-input" id="confirmPass2" type="password" placeholder="Konfirmasi password baru"></div>
                <div style="font-size:12px;color:var(--text-light);">
                    <p>💡 Password harus minimal 8 karakter, mengandung huruf besar, angka, dan simbol.</p>
                </div>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" onclick="saveNewPassword()"><i class="fas fa-save"></i> Ubah Password</button>`);
    };

    window.saveNewPassword = function() {
        const old = document.getElementById('oldPass').value;
        const newP = document.getElementById('newPass2').value;
        const confirm = document.getElementById('confirmPass2').value;
        if(!old) { showToast('Masukkan password saat ini!', 'error'); return; }
        if(newP.length < 8) { showToast('Password minimal 8 karakter!', 'error'); return; }
        if(newP !== confirm) { showToast('Password tidak cocok!', 'error'); return; }
        closeModal();
        showToast('Password berhasil diubah!', 'success');
    };

    window.changeAvatar = function() {
        openModal('📷 Ubah Foto Profil', `
            <div style="text-align:center;padding:20px;">
                <div style="width:120px;height:120px;border-radius:50%;background:var(--bg-primary);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;border:3px dashed var(--border);cursor:pointer;" onclick="showToast('Fitur upload foto akan segera tersedia','info');closeModal();">
                    <i class="fas fa-camera" style="font-size:32px;color:var(--text-light);"></i>
                </div>
                <p style="color:var(--text-light);font-size:13px;">Klik untuk upload foto baru</p>
                <p style="color:var(--text-light);font-size:12px;margin-top:4px;">Format: JPG, PNG. Max: 5MB</p>
            </div>
        `, '<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Tutup</button>');
    };

    window.confirmResetPreferences = function() {
        openModal('🔄 Reset Preferensi', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-undo" style="font-size:48px;color:#f59e0b;margin-bottom:16px;"></i>
                <h3>Reset Semua Preferensi?</h3>
                <p style="color:var(--text-light);margin-top:8px;">Semua pengaturan akan dikembalikan ke default. Tindakan ini tidak dapat dibatalkan.</p>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" style="background:#f59e0b;" onclick="showToast('Preferensi direset ke default!','success');closeModal();">Ya, Reset</button>`);
    };

    window.confirmDisableAccount = function() {
        openModal('🔒 Nonaktifkan Akun', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-user-slash" style="font-size:48px;color:#ef4444;margin-bottom:16px;"></i>
                <h3>Nonaktifkan Akun?</h3>
                <p style="color:var(--text-light);margin-top:8px;">Akun akan dinonaktifkan sementara. Anda masih bisa mengaktifkan kembali dengan login.</p>
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" style="background:#ef4444;" onclick="showToast('Akun dinonaktifkan. Login kembali untuk mengaktifkan.','warning');closeModal();">Ya, Nonaktifkan</button>`);
    };

    window.confirmDeleteAccount = function() {
        openModal('🗑️ Hapus Akun', `
            <div style="text-align:center;padding:20px;">
                <i class="fas fa-skull-crossbones" style="font-size:48px;color:#ef4444;margin-bottom:16px;"></i>
                <h3 style="color:#ef4444;">Hapus Akun Permanen?</h3>
                <p style="color:var(--text-light);margin-top:8px;">Semua data, preferensi, dan akses akan dihapus PERMANEN. Ketik "HAPUS" untuk konfirmasi.</p>
                <input class="setting-input" id="deleteConfirm" placeholder='Ketik "HAPUS"' style="margin-top:16px;">
            </div>
        `, `<button class="btn-save" style="background:var(--text-light);color:#fff;" onclick="closeModal()">Batal</button><button class="btn-save" style="background:#ef4444;" onclick="if(document.getElementById('deleteConfirm').value==='HAPUS'){showToast('Akun dihapus permanen.','error');closeModal();}else{showToast('Konfirmasi tidak cocok! Ketik HAPUS.','error');}">Hapus Akun</button>`);
    };

    // ===========================
    // AI CHARTS
    // ===========================
    function createAIPerformanceChart() {
        const ctx = document.getElementById('chartAIPerformance'); if(!ctx) return;
        chartInstances.aiPerf = new Chart(ctx, { type:'line', data:{ labels:['Minggu 1','Minggu 2','Minggu 3','Minggu 4','Minggu 5','Minggu 6'], datasets:[
            {label:'Prediksi Lalu Lintas',data:[87,89,91,90,93,94],borderColor:'#6366f1',backgroundColor:'rgba(99,102,241,0.1)',borderWidth:3,fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#6366f1'},
            {label:'Prediksi Energi',data:[82,85,87,89,91,92],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,0.05)',borderWidth:3,fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#f59e0b'},
            {label:'Anomaly Detection',data:[90,92,94,93,96,97],borderColor:'#ef4444',backgroundColor:'rgba(239,68,68,0.05)',borderWidth:3,fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#ef4444'}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',titleFont:{family:'Inter',weight:'600'},bodyFont:{family:'Inter'},padding:12,cornerRadius:8,callbacks:{label:ctx=>ctx.dataset.label+': '+ctx.parsed.y+'%'}}},scales:{y:{min:70,max:100,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11},callback:v=>v+'%'}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createTrafficCorridorChart() {
        const ctx = document.getElementById('chartTrafficCorridor'); if(!ctx) return;
        chartInstances.trafficCorridor = new Chart(ctx, { type:'bar', data:{ labels:['Koridor A\n(Sudirman)','Koridor B\n(Thamrin)','Koridor C\n(Gatot Subroto)','Koridor D\n(Rasuna Said)','Koridor E\n(Kuningan)','Koridor F\n(Mega Kuningan)'], datasets:[{label:'Kepadatan (%)',data:[92,78,85,62,45,38],backgroundColor:['rgba(239,68,68,0.8)','rgba(245,158,11,0.8)','rgba(239,68,68,0.7)','rgba(245,158,11,0.7)','rgba(16,185,129,0.8)','rgba(16,185,129,0.8)'],borderRadius:8}]},
            options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8,callbacks:{label:ctx=>'Kepadatan: '+ctx.parsed.y+'%'}}},scales:{y:{beginAtZero:true,max:100,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11},callback:v=>v+'%'}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createAccidentChart() {
        const ctx = document.getElementById('chartAccident'); if(!ctx) return;
        chartInstances.accident = new Chart(ctx, { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[
            {label:'Kecelakaan',data:[42,38,35,30,25,22],borderColor:'#ef4444',backgroundColor:'rgba(239,68,68,0.1)',borderWidth:3,fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#ef4444'},
            {label:'Pelanggaran',data:[120,110,105,95,88,82],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,0.05)',borderWidth:2,borderDash:[5,3],tension:0.4,pointRadius:4,pointBackgroundColor:'#f59e0b'}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8}},scales:{y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11}}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createEnergySectorChart() {
        const ctx = document.getElementById('chartEnergySector'); if(!ctx) return;
        chartInstances.energySector = new Chart(ctx, { type:'doughnut', data:{ labels:['Perumahan','Perkantoran','Industri','Komersial','Publik','Lainnya'], datasets:[{data:[30,25,20,12,8,5],backgroundColor:['#6366f1','#f59e0b','#ef4444','#3b82f6','#22c55e','#a855f7'],borderWidth:0,hoverOffset:10}]},
            options:{responsive:true,maintainAspectRatio:false,cutout:'60%',plugins:{legend:{position:'right',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8,callbacks:{label:ctx=>ctx.label+': '+ctx.parsed+'%'}}}}});
    }

    function createAQIChart() {
        const ctx = document.getElementById('chartAQI'); if(!ctx) return;
        chartInstances.aqi = new Chart(ctx, { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[
            {label:'AQI Zona A',data:[58,52,48,45,43,42],borderColor:'#22c55e',backgroundColor:'rgba(34,197,94,0.1)',borderWidth:3,fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:'#22c55e'},
            {label:'AQI Zona B',data:[65,60,55,52,50,48],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,0.05)',borderWidth:2,tension:0.4,pointRadius:4,pointBackgroundColor:'#f59e0b'},
            {label:'AQI Zona C',data:[72,68,62,58,55,52],borderColor:'#ef4444',backgroundColor:'rgba(239,68,68,0.05)',borderWidth:2,borderDash:[5,3],tension:0.4,pointRadius:4,pointBackgroundColor:'#ef4444'}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8}},scales:{y:{beginAtZero:true,max:100,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11}}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createSafetyZoneChart() {
        const ctx = document.getElementById('chartSafetyZone'); if(!ctx) return;
        chartInstances.safetyZone = new Chart(ctx, { type:'bar', data:{ labels:['Zona 1','Zona 2','Zona 3','Zona 4','Zona 5','Zona 6','Zona 7','Zona 8'], datasets:[
            {label:'Pencurian',data:[12,8,15,6,10,7,9,5],backgroundColor:'rgba(239,68,68,0.7)',borderRadius:4},
            {label:'Vandalisme',data:[5,3,8,4,6,2,4,3],backgroundColor:'rgba(245,158,11,0.7)',borderRadius:4},
            {label:'Kecelakaan',data:[8,6,10,5,7,4,6,3],backgroundColor:'rgba(99,102,241,0.7)',borderRadius:4}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8}},scales:{y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11}}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createComplaintChart() {
        const ctx = document.getElementById('chartComplaint'); if(!ctx) return;
        chartInstances.complaint = new Chart(ctx, { type:'pie', data:{ labels:['Infrastruktur','Sampah','Lalu Lintas','Air Bersih','Lingkungan','Lainnya'], datasets:[{data:[28,18,22,15,10,7],backgroundColor:['#6366f1','#22c55e','#ef4444','#3b82f6','#f59e0b','#a855f7'],borderWidth:2,borderColor:'#fff'}]},
            options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:14,font:{size:11,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8,callbacks:{label:ctx=>ctx.label+': '+ctx.parsed+'%'}}}}});
    }

    function createPermitChart() {
        const ctx = document.getElementById('chartPermit'); if(!ctx) return;
        chartInstances.permit = new Chart(ctx, { type:'bar', data:{ labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[
            {label:'Izin Bangunan',data:[180,210,195,220,240,260],backgroundColor:'rgba(99,102,241,0.7)',borderRadius:6},
            {label:'Izin Usaha',data:[120,140,135,150,160,175],backgroundColor:'rgba(168,85,247,0.7)',borderRadius:6},
            {label:'Izin Lainnya',data:[80,90,85,95,100,110],backgroundColor:'rgba(34,197,94,0.7)',borderRadius:6}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:14,font:{size:11,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8}},scales:{y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11}}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createPerformanceChart() {
        const ctx = document.getElementById('chartPerformance'); if(!ctx) return;
        chartInstances.performance = new Chart(ctx, { type:'radar', data:{ labels:['Lalu Lintas','Energi','Lingkungan','Keamanan','Air Bersih','Layanan Warga'], datasets:[
            {label:'Bulan Ini',data:[84,92,88,90,86,91],borderColor:'#6366f1',backgroundColor:'rgba(99,102,241,0.15)',borderWidth:3,pointBackgroundColor:'#6366f1',pointRadius:5},
            {label:'Bulan Lalu',data:[80,88,85,87,82,88],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,0.08)',borderWidth:2,pointBackgroundColor:'#f59e0b',pointRadius:4,borderDash:[4,2]}
        ]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8}},scales:{r:{beginAtZero:true,max:100,ticks:{font:{family:'Inter',size:10},stepSize:20},pointLabels:{font:{family:'Inter',size:11}},grid:{color:'rgba(0,0,0,0.05)'}}}}});
    }

    function createBudgetChart() {
        const ctx = document.getElementById('chartBudget'); if(!ctx) return;
        chartInstances.budget = new Chart(ctx, { type:'bar', data:{ labels:['Q1 2026','Q2 2026','Q3 2026 (Pred)','Q4 2026 (Pred)'], datasets:[
            {label:'Anggaran',data:[850,920,880,950],backgroundColor:'rgba(99,102,241,0.7)',borderRadius:8},
            {label:'Realisasi',data:[780,860,0,0],backgroundColor:'rgba(34,197,94,0.7)',borderRadius:8}
        ]}, options:{responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12,family:'Inter'}}},tooltip:{backgroundColor:'#1e293b',padding:12,cornerRadius:8,callbacks:{label:ctx=>ctx.dataset.label+': Rp '+ctx.parsed.y+' M'}}},scales:{y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{family:'Inter',size:11},callback:v=>'Rp '+v+'M'}},x:{grid:{display:false},ticks:{font:{family:'Inter',size:11}}}}}});
    }

    function createIntegrityChart2() {
        const ctx = document.getElementById('chartIntegrity2'); if(!ctx) return;
        chartInstances.integrity2 = new Chart(ctx, { type:'doughnut', data:{ labels:['Verified','Pending','Failed'], datasets:[{data:[99.1,0.7,0.2],backgroundColor:['#10b981','#f59e0b','#ef4444'],borderWidth:0,hoverOffset:8}]},
            options:{responsive:true,maintainAspectRatio:false,cutout:'72%',plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:12,font:{size:11,family:'Inter'}}}}}});
    }

    // ===========================
    // REAL-TIME SIMULATION
    // ===========================
    setInterval(()=>{
        const el = document.getElementById('kpiTraffic'); if(el) el.textContent = (80+Math.random()*10).toFixed(1)+'%';
        const el2 = document.getElementById('kpiEnergy'); if(el2) el2.textContent = (4.2+Math.random()*1.5).toFixed(1)+' GW';
        const el3 = document.getElementById('kpiWater'); if(el3) el3.textContent = (90+Math.random()*5).toFixed(1)+'%';
        const el4 = document.getElementById('kpiAir'); if(el4) el4.textContent = Math.floor(38+Math.random()*15);
        const el5 = document.getElementById('kpiWaste'); if(el5) el5.textContent = (75+Math.random()*8).toFixed(1)+'%';
        const el6 = document.getElementById('kpiBC'); if(el6) el6.textContent = (1284567+Math.floor(Math.random()*5)).toLocaleString();
        const lat = document.getElementById('latency'); if(lat) lat.textContent = Math.floor(8+Math.random()*15)+'ms';
        const bcS = document.getElementById('bcStatus'); if(bcS) bcS.textContent = 'Synced ✓';
    }, 5000);

    // ===========================
    // KEYBOARD SHORTCUTS
    // ===========================
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape') closeModal();
        if(e.ctrlKey && e.key === 'k') { e.preventDefault(); document.getElementById('searchInput').focus(); }
    });

    // ===========================
    // CONSOLE
    // ===========================
    console.log('%c🏙️ Smart City Dashboard v3.2.1','font-size:20px;font-weight:bold;color:#6366f1;');
    console.log('%cAI & Blockchain Powered | 2026','font-size:12px;color:#64748b;');
});
