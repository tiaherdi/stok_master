<template>
  <div class="page-layout">
    <Sidebar />
    <div class="page-main">
      <!-- Top bar -->
      <TopBar title="Dashboard" />

      <div class="page-content">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p class="text-slate-500 text-sm mt-1">Ringkasan data stok &amp; transaksi harian</p>
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-4 gap-4 mb-6">
          <div class="card p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all" @click="$router.push('/products')">
            <div class="flex items-start justify-between mb-3">
              <div class="bg-blue-50 p-2.5 rounded-xl">
                <svg class="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V7"/>
                </svg>
              </div>
              <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="text-3xl font-bold text-slate-900">{{ stats.total_products }}</div>
            <div class="text-sm text-slate-500 mt-1">Total Produk</div>
          </div>

          <div class="card p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all" @click="$router.push({ path: '/stock', query: { tab: 'riwayat', type: 'IN' } })">
            <div class="flex items-start justify-between mb-3">
              <div class="bg-green-50 p-2.5 rounded-xl">
                <svg class="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
              </div>
              <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="text-3xl font-bold text-slate-900">{{ stats.total_qty_in }}</div>
            <div class="text-sm text-slate-500 mt-1">Total Qty Masuk</div>
          </div>

          <div class="card p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all" @click="$router.push({ path: '/stock', query: { tab: 'riwayat', type: 'OUT' } })">
            <div class="flex items-start justify-between mb-3">
              <div class="bg-orange-50 p-2.5 rounded-xl">
                <svg class="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
                </svg>
              </div>
              <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="text-3xl font-bold text-slate-900">{{ stats.total_qty_out }}</div>
            <div class="text-sm text-slate-500 mt-1">Total Qty Keluar</div>
          </div>

          <div class="card p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all" @click="$router.push({ path: '/stock', query: { filter: 'kritis' } })">
            <div class="flex items-start justify-between mb-3">
              <div class="bg-red-50 p-2.5 rounded-xl">
                <svg class="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
              </div>
              <svg class="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <div class="text-3xl font-bold text-slate-900">{{ stats.critical_count }}</div>
            <div class="text-sm text-slate-500 mt-1">Stok Kritis</div>
          </div>
        </div>

        <!-- Chart -->
        <div class="card p-6 mb-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="font-semibold text-slate-900">Aktivitas 7 Hari Terakhir</h2>
              <p class="text-xs text-slate-500 mt-0.5">Qty masuk vs keluar per hari</p>
            </div>
            <svg class="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
          </div>

          <svg :viewBox="'0 0 ' + svgW + ' ' + svgH" class="w-full h-48">
            <!-- Grid lines -->
            <line
              v-for="g in chart.grid"
              :key="'g'+g.y"
              :x1="svgPadL" :y1="g.y"
              :x2="svgW - svgPadR" :y2="g.y"
              stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1"
            />
            <!-- Y-axis labels -->
            <text
              v-for="g in chart.grid"
              :key="'gy'+g.y"
              :x="svgPadL - 6" :y="g.y + 4"
              text-anchor="end" font-size="10" fill="#94a3b8"
            >{{ g.val }}</text>
            <!-- Qty-in line -->
            <polyline
              v-if="chart.inPoints"
              :points="chart.inPoints"
              fill="none" stroke="#22c55e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"
            />
            <!-- Qty-out line -->
            <polyline
              v-if="chart.outPoints"
              :points="chart.outPoints"
              fill="none" stroke="#f97316" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"
            />
            <!-- Data dots in -->
            <circle
              v-for="(pt, i) in chart.inDots"
              :key="'din'+i"
              :cx="pt.x" :cy="pt.y" r="3" fill="white" stroke="#22c55e" stroke-width="2"
            />
            <!-- Data dots out -->
            <circle
              v-for="(pt, i) in chart.outDots"
              :key="'dout'+i"
              :cx="pt.x" :cy="pt.y" r="3" fill="white" stroke="#f97316" stroke-width="2"
            />
            <!-- X-axis labels -->
            <text
              v-for="lbl in chart.xLabels"
              :key="'xl'+lbl.x"
              :x="lbl.x" :y="svgH - 4"
              text-anchor="middle" font-size="10" fill="#94a3b8"
            >{{ lbl.label }}</text>
          </svg>

          <!-- Legend -->
          <div class="flex gap-4 mt-2">
            <div class="flex items-center gap-1.5 text-xs text-slate-500">
              <div class="w-3 h-0.5 bg-green-500 rounded"></div> Qty Masuk
            </div>
            <div class="flex items-center gap-1.5 text-xs text-slate-500">
              <div class="w-3 h-0.5 bg-orange-500 rounded"></div> Qty Keluar
            </div>
          </div>
        </div>

        <!-- Bottom row: Stok Kritis + Quick Actions -->
        <div class="grid grid-cols-2 gap-4">
          <!-- Stok Kritis -->
          <div class="card p-5">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                <span class="font-semibold text-slate-900 text-sm">Stok Kritis</span>
              </div>
              <span class="text-xs text-slate-500">Produk perlu segera di-restock</span>
              <router-link to="/stock" class="text-xs text-blue-500 hover:text-blue-600">Lihat semua →</router-link>
            </div>
            <div v-if="criticalProducts.length === 0" class="text-sm text-slate-400 py-4 text-center">
              Tidak ada produk kritis
            </div>
            <div v-for="p in criticalProducts" :key="p.id" class="flex items-center justify-between py-3 border-t border-slate-100 first:border-0">
              <div>
                <div class="text-sm font-medium text-slate-900">{{ p.sku }}</div>
                <div class="text-xs text-slate-400">{{ p.variant }}</div>
              </div>
              <div class="text-right">
                <div class="text-sm font-bold text-red-500">{{ p.stock }} {{ p.unit || 'pcs' }}</div>
                <div class="text-xs text-slate-400">Min: {{ p.min_stock }}</div>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="flex flex-col gap-3">
            <router-link to="/resi" class="rounded-2xl shadow-sm p-5 bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold text-white">Input Resi Hari Ini</div>
                  <div class="text-blue-200 text-sm mt-1">Catat penjualan harian</div>
                </div>
                <svg class="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </div>
            </router-link>

            <router-link to="/chat" class="rounded-2xl shadow-sm p-5 bg-slate-800 hover:bg-slate-900 transition-colors cursor-pointer">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold text-white">Tanya AI Stok</div>
                  <div class="text-slate-400 text-sm mt-1">"Berapa sisa stok produk X?"</div>
                </div>
                <svg class="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue';
import TopBar from '../components/TopBar.vue';
import api from '../api';

export default {
  components: { Sidebar, TopBar },
  data() {
    return {
      stats: { total_products: 0, total_qty_in: 0, total_qty_out: 0, critical_count: 0 },
      chartData: [],
      criticalProducts: [],
      svgW: 780,
      svgH: 180,
      svgPadL: 40,
      svgPadR: 20,
      svgPadT: 16,
      svgPadB: 30
    };
  },
  computed: {
    chart() {
      const data = this.chartData;
      if (!data || data.length === 0) return { grid: [], inPoints: '', outPoints: '', inDots: [], outDots: [], xLabels: [] };
      const { svgW, svgH, svgPadL, svgPadR, svgPadT, svgPadB } = this;
      const cW = svgW - svgPadL - svgPadR;
      const cH = svgH - svgPadT - svgPadB;
      const n = data.length;
      const xStep = n > 1 ? cW / (n - 1) : 0;
      const maxVal = Math.max(...data.map(d => Math.max(d.qty_in, d.qty_out)), 4);
      const roundedMax = Math.ceil(maxVal / 4) * 4;
      const toX = i => svgPadL + i * xStep;
      const toY = v => svgPadT + cH - (v / roundedMax) * cH;
      const grid = [0, 1, 2, 3, 4].map(i => {
        const val = Math.round((roundedMax / 4) * i);
        return { y: toY(val), val };
      });
      const inDots = data.map((d, i) => ({ x: toX(i), y: toY(d.qty_in) }));
      const outDots = data.map((d, i) => ({ x: toX(i), y: toY(d.qty_out) }));
      const inPoints = inDots.map(p => `${p.x},${p.y}`).join(' ');
      const outPoints = outDots.map(p => `${p.x},${p.y}`).join(' ');
      const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
      const xLabels = data.map((d, i) => {
        const dt = new Date(d.date);
        return { x: toX(i), label: `${dt.getDate()} ${months[dt.getMonth()]}` };
      });
      return { grid, inPoints, outPoints, inDots, outDots, xLabels };
    }
  },
  methods: {
    async load() {
      try {
        const [statsRes, productsRes] = await Promise.all([
          api.get('/transactions/stats'),
          api.get('/products/summary')
        ]);
        const s = statsRes.data;
        this.stats = {
          total_products: s.total_products,
          total_qty_in: s.total_qty_in,
          total_qty_out: s.total_qty_out,
          critical_count: s.critical_count
        };
        this.chartData = s.chart_data || [];
        this.criticalProducts = productsRes.data.filter(p => {
          const s = Number(p.stock);
          return s < 0 || s <= 1 || s < Number(p.min_stock);
        });
      } catch (e) {
        console.error(e);
      }
    }
  },
  mounted() {
    this.load();
  }
};
</script>
