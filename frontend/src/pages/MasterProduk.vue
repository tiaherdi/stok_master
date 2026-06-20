<template>
  <div class="page-layout">
    <Sidebar />
    <div class="page-main">
      <TopBar title="Master Produk" />

      <div class="page-content">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Master Produk</h1>
            <p class="text-slate-500 text-sm mt-1">Kelola data SKU dan variant produk</p>
          </div>
          <button @click="openAdd" class="btn-primary flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
            Tambah Produk
          </button>
        </div>

        <!-- Search -->
        <div class="card px-4 py-3 mb-6 flex items-center gap-3">
          <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input v-model="search" type="text" placeholder="Cari SKU, nama, kategori..." class="border-0 flex-1 focus:ring-0 px-0 py-0 text-sm" />
        </div>

        <!-- Product Table -->
        <div class="card overflow-x-auto">
          <table class="w-full text-sm table-fixed">
            <thead>
              <tr class="border-b border-slate-100">
                <th class="text-left text-xs font-medium text-slate-500 px-5 py-3.5 w-[32%]">SKU</th>
                <th class="text-left text-xs font-medium text-slate-500 px-4 py-3.5 w-[42%]">Variant</th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 w-[16%]">Stok</th>
                <th class="text-right text-xs font-medium text-slate-500 px-4 py-3.5 w-[10%]">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-if="filtered.length === 0">
                <td colspan="4" class="text-center py-12 text-slate-400 text-sm">Tidak ada produk ditemukan</td>
              </tr>
              <tr v-for="p in filtered" :key="p.id" class="hover:bg-slate-50 transition-colors group">
                <td class="px-5 py-3.5">
                  <span class="text-blue-600 font-semibold text-xs">{{ p.sku }}</span>
                </td>
                <td class="px-4 py-3.5 text-slate-700 truncate">{{ p.variant || '—' }}</td>
                <td class="px-4 py-3.5 text-right font-semibold text-slate-900">
                  {{ p.stock }} <span class="text-slate-400 text-xs font-normal">pcs</span>
                </td>
                <td class="px-4 py-3.5">
                  <div class="flex items-center justify-end gap-1">
                    <button @click="edit(p)" class="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                    </button>
                    <button @click="del(p)" class="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showForm" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="card p-6 w-[420px] shadow-xl">
        <h3 class="font-semibold text-slate-900 mb-5">{{ editProd ? 'Edit' : 'Tambah' }} Produk</h3>
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Nama Produk</label>
            <input v-model="form.sku" @change="form.variant = ''" list="sku-list" placeholder="Pilih atau ketik nama produk..." class="w-full" />
            <datalist id="sku-list">
              <option v-for="s in uniqueSkus" :key="s" :value="s" />
            </datalist>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Variant</label>
            <input v-model="form.variant" list="variant-list" placeholder="Pilih atau ketik variant..." class="w-full" />
            <datalist id="variant-list">
              <option v-for="v in variantsForForm" :key="v" :value="v" />
            </datalist>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-500 mb-1.5">Stok Awal</label>
            <input v-model.number="form.stock" type="number" placeholder="0" class="w-full" />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button @click="closeForm" class="btn-outline">Batal</button>
            <button @click="save" class="btn-primary">Simpan</button>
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
      products: [],
      search: '',
      showForm: false,
      editProd: null,
      form: { sku: '', variant: '', stock: 0 }
    };
  },
  computed: {
    filtered() {
      const q = this.search.toLowerCase();
      if (!q) return this.products;
      return this.products.filter(p =>
        (p.sku || '').toLowerCase().includes(q) ||
        (p.variant || '').toLowerCase().includes(q)
      );
    },
    uniqueSkus() {
      return [...new Set(this.products.map(p => p.sku))].sort();
    },
    variantsForForm() {
      if (!this.form.sku) return [];
      return this.products
        .filter(p => p.sku === this.form.sku)
        .map(p => p.variant)
        .filter(Boolean);
    }
  },
  methods: {
    formatPrice(val) {
      return 'Rp ' + Number(val || 0).toLocaleString('id-ID');
    },
    async load() {
      const r = await api.get('/products');
      this.products = r.data;
    },
    openAdd() {
      this.editProd = null;
      this.form = { sku: '', variant: '', stock: 0 };
      this.showForm = true;
    },
    edit(p) {
      this.editProd = p;
      this.form = { sku: p.sku, variant: p.variant, stock: p.stock };
      this.showForm = true;
    },
    closeForm() {
      this.showForm = false;
      this.editProd = null;
    },
    async del(p) {
      if (!confirm(`Hapus produk ${p.sku}?`)) return;
      await api.delete(`/products/${p.id}`);
      this.load();
    },
    async save() {
      try {
        if (this.editProd) await api.put(`/products/${this.editProd.id}`, this.form);
        else await api.post('/products', this.form);
        this.closeForm();
        this.load();
      } catch (e) {
        alert(e.response?.data?.error || 'Gagal');
      }
    }
  },
  mounted() { this.load(); }
};
</script>
