<template>
  <div class="page-layout">
    <Sidebar />
    <div class="page-main">
      <TopBar title="Input Resi" />

      <div class="page-content">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Input Resi Penjualan</h1>
          <p class="text-slate-500 text-sm mt-1">Catat data penjualan/pengiriman harian</p>
        </div>

        <!-- Form Card -->
        <div class="card p-6 mb-6">
          <div class="flex items-center gap-2 mb-5">
            <svg class="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <span class="font-semibold text-slate-900">Form Input</span>
          </div>

          <!-- Date -->
          <div class="mb-5">
            <label class="block text-xs font-medium text-slate-600 mb-1.5">Tanggal</label>
            <input type="date" v-model="date" class="w-48" />
          </div>

          <!-- Rows -->
          <div class="overflow-x-auto mb-4">
          <div class="space-y-3 min-w-[600px]">
            <div v-for="(row, idx) in rows" :key="row.id" class="grid gap-3 min-w-[600px]" style="grid-template-columns: 2fr 1.5fr 80px 1fr 36px">
              <div>
                <label class="block text-xs font-medium text-slate-500 mb-1">SKU *</label>
                <select v-model="row.sku" @change="onSkuChange(row)" class="w-full">
                  <option value="">-- Pilih SKU --</option>
                  <option v-for="sku in uniqueSkus" :key="sku" :value="sku">{{ sku }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-500 mb-1">Variant *</label>
                <select v-model="row.variant" class="w-full" :disabled="!row.sku">
                  <option value="">-- Pilih Variant --</option>
                  <option v-for="v in getVariants(row.sku)" :key="v" :value="v">{{ v }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-500 mb-1">Qty *</label>
                <input type="number" v-model.number="row.qty" min="1" placeholder="Qty" class="w-full" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-500 mb-1">Catatan</label>
                <input type="text" v-model="row.note" placeholder="Catatan" class="w-full" />
              </div>
              <div class="flex items-end pb-0.5">
                <button @click="removeRow(idx)" class="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          </div>

          <div class="flex items-center justify-between">
            <button @click="addRow" class="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-blue-300 px-4 py-2 rounded-xl transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
              </svg>
              Tambah Baris
            </button>
            <button @click="submitAll" class="btn-primary flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Simpan Semua
            </button>
          </div>
        </div>

        <!-- Today's Data -->
        <div class="card p-6">
          <h3 class="font-semibold text-slate-900 mb-4">Data Hari Ini ({{ formatDateDisplay(date) }})</h3>
          <div v-if="transactions.length === 0" class="text-center py-12">
            <svg class="w-10 h-10 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <p class="text-sm text-slate-400">Belum ada data untuk tanggal ini</p>
          </div>
          <div v-else class="space-y-2">
            <div v-for="t in transactions" :key="t.id"
              class="flex justify-between items-center border border-slate-100 rounded-xl px-4 py-3 hover:bg-slate-50 transition-colors">
              <div>
                <div class="text-sm text-blue-600 font-semibold">{{ t.sku }}</div>
                <div class="text-xs text-slate-400">{{ t.variant }}</div>
              </div>
              <div class="text-right">
                <div class="text-base font-semibold text-slate-900">-{{ t.qty }}</div>
                <div class="text-xs text-slate-400">{{ t.note || '' }}</div>
              </div>
            </div>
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
let idSeq = 1;
const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

export default {
  components: { Sidebar, TopBar },
  data() {
    return {
      date: new Date().toISOString().slice(0, 10),
      products: [],
      rows: [{ id: idSeq++, sku: '', variant: '', qty: 1, note: '' }],
      transactions: []
    };
  },
  computed: {
    uniqueSkus() {
      return [...new Set(this.products.map(p => p.sku))].sort();
    }
  },
  methods: {
    formatDateDisplay(d) {
      if (!d) return '';
      const dt = new Date(d + 'T00:00:00');
      return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`;
    },
    async loadProducts() {
      try {
        const r = await api.get('/products');
        this.products = r.data;
      } catch (e) { console.error(e); }
    },
    addRow() {
      this.rows.push({ id: idSeq++, sku: '', variant: '', qty: 1, note: '' });
    },
    removeRow(i) {
      this.rows.splice(i, 1);
      if (this.rows.length === 0) this.addRow();
    },
    getVariants(sku) {
      return this.products.filter(p => p.sku === sku).map(p => p.variant);
    },
    onSkuChange(row) {
      row.variant = '';
      const variants = this.getVariants(row.sku);
      if (variants.length === 1) row.variant = variants[0];
    },
    async submitAll() {
      const items = this.rows.filter(r => r.sku && r.qty > 0).map(r => ({ sku: r.sku, qty: r.qty, note: r.note }));
      if (items.length === 0) { alert('Pilih minimal 1 baris valid'); return; }
      try {
        await api.post('/transactions', { date: this.date, items });
        alert('Disimpan');
        this.rows = [{ id: idSeq++, sku: '', variant: '', qty: 1, note: '' }];
        await this.loadTransactions();
        await this.loadProducts();
      } catch (e) {
        console.error(e);
        alert(e.response?.data?.error || 'Gagal menyimpan');
      }
    },
    async loadTransactions() {
      try {
        const r = await api.get('/transactions', { params: { date: this.date } });
        this.transactions = r.data;
      } catch (e) { console.error(e); }
    }
  },
  async mounted() {
    await this.loadProducts();
    await this.loadTransactions();
  },
  watch: {
    date() { this.loadTransactions(); }
  }
};
</script>
