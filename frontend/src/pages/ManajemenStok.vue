<template>
  <div class="page-layout">
    <Sidebar />
    <div class="page-main">
      <TopBar title="Manajemen Stok" />

      <!-- Sticky sub-header -->
      <div class="sticky top-16 z-20 bg-slate-50 px-4 md:px-8 pt-6 md:pt-8 pb-4 border-b border-slate-100">
        <div class="flex justify-between items-start mb-5">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Manajemen Stok</h1>
            <p class="text-slate-500 text-sm mt-1">Kelola stok masuk, keluar &amp; saldo produk</p>
          </div>
          <button @click="openAdd" class="btn-primary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
            Tambah Transaksi
          </button>
        </div>

        <!-- Tabs -->
        <div class="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          <button
            @click="activeTab = 'ringkasan'"
            class="px-5 py-2 text-sm font-medium rounded-lg transition-colors"
            :class="activeTab === 'ringkasan' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'"
          >Ringkasan Stok</button>
          <button
            @click="activeTab = 'riwayat'; loadHistory()"
            class="px-5 py-2 text-sm font-medium rounded-lg transition-colors"
            :class="activeTab === 'riwayat' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'"
          >Riwayat Transaksi</button>
        </div>
      </div>

      <div class="page-content pt-6">
        <!-- Search -->
        <div class="card px-4 py-3 mb-4 flex items-center gap-3">
          <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input v-model="q" type="text" placeholder="Cari SKU atau nama produk..." class="border-0 flex-1 focus:ring-0 px-0 py-0 text-sm" />
        </div>

        <!-- Active filter indicator -->
        <div v-if="kritisOnly" class="flex items-center gap-2 mb-3 px-4 py-2.5 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
          Menampilkan <strong class="mx-1">{{ filtered.length }} produk kritis</strong> yang perlu di-restock
          <button @click="kritisOnly = false" class="ml-auto text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1">
            Hapus filter ×
          </button>
        </div>
        <div v-if="historyTypeFilter" class="flex items-center gap-2 mb-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
          </svg>
          Filter: riwayat <strong class="mx-1">{{ historyTypeFilter === 'IN' ? 'stok masuk' : 'stok keluar' }}</strong>
          <button @click="historyTypeFilter = null" class="ml-auto text-xs text-slate-500 hover:text-slate-700">Hapus filter ×</button>
        </div>

        <!-- Ringkasan Stok Tab -->
        <div v-if="activeTab === 'ringkasan'" class="card overflow-x-auto">
          <table class="w-full text-sm table-fixed">
            <thead>
              <tr class="border-b border-slate-100">
                <th class="text-left text-xs font-medium text-slate-500 px-5 py-3.5 cursor-pointer select-none hover:text-slate-700 w-44" @click="toggleSort('sku')">
                  <div class="flex items-center gap-1">SKU <SortIcon :col="'sku'" :sort="sort"/></div>
                </th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700 w-52" @click="toggleSort('variant')">
                  <div class="flex items-center gap-1">Variant <SortIcon :col="'variant'" :sort="sort"/></div>
                </th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700" @click="toggleSort('stok_awal')">
                  <div class="flex items-center justify-end gap-1">Stok Awal <SortIcon :col="'stok_awal'" :sort="sort"/></div>
                </th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700" @click="toggleSort('qty_in')">
                  <div class="flex items-center justify-end gap-1">Pemasukan <SortIcon :col="'qty_in'" :sort="sort"/></div>
                </th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700" @click="toggleSort('qty_out')">
                  <div class="flex items-center justify-end gap-1">Pengeluaran <SortIcon :col="'qty_out'" :sort="sort"/></div>
                </th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700" @click="toggleSort('stock')">
                  <div class="flex items-center justify-end gap-1">Stok Akhir <SortIcon :col="'stock'" :sort="sort"/></div>
                </th>
                <th class="text-center text-xs font-medium text-slate-500 px-4 py-3.5 cursor-pointer select-none hover:text-slate-700" @click="toggleSort('status')">
                  <div class="flex items-center justify-center gap-1">Status <SortIcon :col="'status'" :sort="sort"/></div>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="p in sortedFiltered" :key="p.id" class="hover:bg-slate-50 transition-colors">
                <td class="px-5 py-3.5">
                  <span class="text-blue-600 font-semibold text-xs">{{ p.sku }}</span>
                </td>
                <td class="px-4 py-3.5 text-slate-500">{{ p.variant }}</td>
                <td class="px-4 py-3.5 text-right text-slate-700">{{ stokAwal(p) }} <span class="text-slate-400 text-xs">pcs</span></td>
                <td class="px-4 py-3.5 text-right">
                  <span class="text-green-600 font-medium flex items-center justify-end gap-1">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
                    {{ p.qty_in }}
                  </span>
                </td>
                <td class="px-4 py-3.5 text-right">
                  <span class="text-orange-500 font-medium flex items-center justify-end gap-1">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
                    {{ p.qty_out }}
                  </span>
                </td>
                <td class="px-4 py-3.5 text-right font-semibold text-slate-900">{{ p.stock }} <span class="text-slate-400 text-xs font-normal">pcs</span></td>
                <td class="px-4 py-3.5 text-center">
                  <span v-if="Number(p.stock) < 0" class="badge-warning flex items-center justify-center gap-1 w-fit mx-auto">
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4"/></svg>
                    Kurang
                  </span>
                  <span v-else-if="Number(p.stock) <= 1 || Number(p.stock) < Number(p.min_stock)" class="badge-critical flex items-center justify-center gap-1 w-fit mx-auto">
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01"/></svg>
                    Kritis
                  </span>
                  <span v-else class="badge-safe flex items-center justify-center gap-1 w-fit mx-auto">
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                    Aman
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Riwayat Transaksi Tab -->
        <div v-if="activeTab === 'riwayat'" class="card overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100">
                <th class="text-left text-xs font-medium text-slate-500 px-5 py-3.5">Tanggal</th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5">SKU</th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5">Produk</th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5">Tipe</th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5">Qty</th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5">Catatan</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="t in filteredHistory" :key="t.id" class="hover:bg-slate-50">
                <td class="px-5 py-3 text-slate-500">{{ formatDate(t.created_at) }}</td>
                <td class="px-4 py-3 text-blue-600 font-semibold text-xs">{{ t.sku }}</td>
                <td class="px-4 py-3 text-slate-800 font-medium">{{ t.sku }}</td>
                <td class="px-4 py-3">
                  <span v-if="t.type === 'IN'" class="badge-safe">Masuk</span>
                  <span v-else class="badge-critical">Keluar</span>
                </td>
                <td class="px-4 py-3 text-right font-medium">{{ t.qty }}</td>
                <td class="px-4 py-3 text-slate-400 text-xs">{{ t.note || '—' }}</td>
              </tr>
              <tr v-if="filteredHistory.length === 0">
                <td colspan="6" class="text-center py-10 text-slate-400 text-sm">Belum ada riwayat transaksi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add Transaction Modal -->
    <div v-if="showAdd" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="card p-6 w-[420px] shadow-xl">
        <h3 class="font-semibold text-slate-900 mb-4">Tambah Transaksi</h3>
        <div class="space-y-4">
          <!-- Type toggle -->
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Jenis Transaksi</label>
            <div class="flex rounded-lg border border-slate-200 overflow-hidden">
              <button
                @click="add.type = 'IN'"
                class="flex-1 py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                :class="add.type === 'IN' ? 'bg-green-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
                </svg>
                Stok Masuk
              </button>
              <button
                @click="add.type = 'OUT'"
                class="flex-1 py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                :class="add.type === 'OUT' ? 'bg-orange-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                </svg>
                Stok Keluar
              </button>
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Pilih Produk</label>
            <select v-model="add.sku" class="w-full">
              <option value="">-- Pilih SKU --</option>
              <option v-for="p in products" :key="p.id || p.sku" :value="p.sku">{{ p.sku }} — {{ p.variant }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Qty</label>
            <input type="number" v-model.number="add.qty" min="1" class="w-full" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Catatan</label>
            <input v-model="add.note" placeholder="Opsional" class="w-full" />
          </div>
          <div class="flex justify-end gap-2 pt-1">
            <button @click="showAdd = false" class="btn-outline">Batal</button>
            <button @click="saveTrans" class="btn-primary" :class="add.type === 'IN' ? 'bg-green-500 hover:bg-green-600 border-green-500' : ''">Simpan</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { h } from 'vue';
import Sidebar from '../components/Sidebar.vue';
import TopBar from '../components/TopBar.vue';
import api from '../api';

const SortIcon = {
  props: ['col', 'sort'],
  render() {
    const isActive = this.sort.col === this.col;
    const d = !isActive
      ? 'M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4'
      : this.sort.dir === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7';
    return h('svg', {
      class: `w-3 h-3 shrink-0 ${isActive ? 'text-blue-500' : 'text-slate-300'}`,
      viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5'
    }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d })]);
  }
};

export default {
  components: { Sidebar, TopBar, SortIcon },
  data() {
    return {
      products: [],
      list: [],
      history: [],
      q: '',
      activeTab: 'ringkasan',
      kritisOnly: false,
      historyTypeFilter: null,
      sort: { col: null, dir: 'asc' },
      showAdd: false,
      add: { sku: '', qty: 1, note: '', type: 'OUT' }
    };
  },
  computed: {
    filtered() {
      const q = this.q.toLowerCase();
      return this.list.filter(p => {
        if (this.kritisOnly) {
          const s = Number(p.stock);
          const isKritisOrKurang = s < 0 || s <= 1 || s < Number(p.min_stock);
          if (!isKritisOrKurang) return false;
        }
        return !q || (p.sku || '').toLowerCase().includes(q) || (p.variant || '').toLowerCase().includes(q);
      });
    },
    filteredHistory() {
      if (!this.historyTypeFilter) return this.history;
      return this.history.filter(t => t.type === this.historyTypeFilter);
    },
    sortedFiltered() {
      const arr = [...this.filtered];
      const { col, dir } = this.sort;
      if (!col) return arr;
      const mult = dir === 'asc' ? 1 : -1;
      const statusRank = p => {
        const s = Number(p.stock);
        if (s < 0) return 0;
        if (s <= 1 || s < Number(p.min_stock)) return 1;
        return 2;
      };
      return arr.sort((a, b) => {
        let va, vb;
        if (col === 'stok_awal') {
          va = Number(a.stock) + Number(a.qty_out) - Number(a.qty_in);
          vb = Number(b.stock) + Number(b.qty_out) - Number(b.qty_in);
        } else if (col === 'status') {
          va = statusRank(a); vb = statusRank(b);
        } else {
          va = a[col]; vb = b[col];
        }
        if (typeof va === 'string') return mult * va.localeCompare(vb, 'id');
        return mult * (Number(va) - Number(vb));
      });
    }
  },
  methods: {
    toggleSort(col) {
      if (this.sort.col === col) {
        this.sort.dir = this.sort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        this.sort.col = col;
        this.sort.dir = 'asc';
      }
    },
    stokAwal(p) {
      return Number(p.stock) + Number(p.qty_out) - Number(p.qty_in);
    },
    formatDate(d) {
      if (!d) return '';
      const dt = new Date(d);
      const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
      return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`;
    },
    async load() {
      try {
        const r = await api.get('/products/summary');
        this.list = r.data;
        this.products = r.data;
      } catch (e) { console.error(e); }
    },
    async loadHistory() {
      try {
        const r = await api.get('/transactions', { params: { all: 'true' } });
        this.history = r.data;
      } catch (e) { console.error(e); }
    },
    openAdd() {
      this.add = { sku: '', qty: 1, note: '', type: 'OUT' };
      this.showAdd = true;
    },
    async saveTrans() {
      if (!this.add.sku || !this.add.qty) return alert('SKU & qty required');
      try {
        await api.post('/transactions', {
          date: new Date().toISOString().slice(0, 10),
          items: [{ sku: this.add.sku, qty: this.add.qty, note: this.add.note, type: this.add.type }]
        });
        this.showAdd = false;
        this.add = { sku: '', qty: 1, note: '', type: 'OUT' };
        await this.load();
      } catch (e) {
        alert(e.response?.data?.error || 'Gagal');
      }
    }
  },
  mounted() {
    this.load();
    const { filter, tab, type } = this.$route.query;
    if (filter === 'kritis') this.kritisOnly = true;
    if (tab === 'riwayat') {
      this.activeTab = 'riwayat';
      this.loadHistory();
    }
    if (type === 'IN' || type === 'OUT') this.historyTypeFilter = type;
  }
};
</script>
