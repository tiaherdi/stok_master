<template>
  <div class="page-layout">
    <Sidebar />
    <div class="page-main">
      <TopBar title="Live Chat AI" />

      <div class="page-content flex flex-col h-[calc(100vh-65px)]">
        <div class="mb-5">
          <h1 class="text-2xl font-bold text-slate-900">Live Chat AI</h1>
          <p class="text-slate-500 text-sm mt-1">Tanya tentang stok, penjualan, dan laporan produk</p>
        </div>

        <div class="card flex flex-col flex-1 overflow-hidden">
          <!-- StokBot Header -->
          <div class="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1"/>
                </svg>
              </div>
              <div>
                <div class="font-semibold text-slate-900 text-sm">StokBot AI</div>
                <div class="flex items-center gap-1.5 text-xs text-slate-400">
                  <div class="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Online · Siap membantu
                </div>
              </div>
            </div>
            <button class="text-slate-300 hover:text-slate-500 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 3l14 9-14 9V3z"/>
              </svg>
            </button>
          </div>

          <!-- Messages -->
          <div ref="log" class="flex-1 overflow-y-auto p-5 space-y-3">
            <div v-for="(msg, i) in messages" :key="i">
              <!-- Bot message -->
              <div v-if="msg.from === 'bot'" class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1"/>
                  </svg>
                </div>
                <div class="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm max-w-[75%]">
                  {{ msg.text }}
                </div>
              </div>
              <!-- User message -->
              <div v-else class="flex justify-end">
                <div class="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm max-w-[75%]">
                  {{ msg.text }}
                </div>
              </div>
            </div>
            <!-- Typing indicator -->
            <div v-if="loading" class="flex items-start gap-3">
              <div class="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <svg class="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1"/>
                </svg>
              </div>
              <div class="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay:0ms"></span>
                <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay:150ms"></span>
                <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay:300ms"></span>
              </div>
            </div>
          </div>

          <!-- Suggestion chips -->
          <div class="px-5 py-3 border-t border-slate-100 flex flex-wrap gap-2">
            <button
              v-for="chip in chips"
              :key="chip"
              @click="sendChip(chip)"
              class="text-xs text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600 px-3 py-1.5 rounded-full transition-colors"
            >{{ chip }}</button>
          </div>

          <!-- Input -->
          <div class="px-4 py-3 border-t border-slate-100">
            <div class="flex gap-2 items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
              <input
                v-model="text"
                @keyup.enter="send"
                class="flex-1 bg-transparent border-0 focus:ring-0 text-sm px-0 py-1 text-slate-800 placeholder-slate-400"
                placeholder="Tanya tentang stok... (tekan Enter untuk kirim)"
              />
              <button
                @click="send"
                :disabled="!text.trim() || loading"
                class="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shrink-0"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </svg>
              </button>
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

export default {
  components: { Sidebar, TopBar },
  data() {
    return {
      text: '',
      loading: false,
      messages: [
        { from: 'bot', text: 'Halo! Saya adalah asisten stok Anda. Tanyakan apa saja tentang stok, penjualan, atau laporan produk. 😊' }
      ],
      chips: [
        'Berapa sisa stok semua produk?',
        'Produk mana yang stoknya kritis?',
        'Berapa total penjualan hari ini?',
        'Tampilkan produk dengan stok terbanyak',
        'Berapa qty masuk minggu ini?'
      ]
    };
  },
  methods: {
    async sendChip(chip) {
      this.text = chip;
      await this.send();
    },
    async send() {
      const message = this.text.trim();
      if (!message || this.loading) return;
      this.messages.push({ from: 'user', text: message });
      this.text = '';
      this.loading = true;
      this.scrollToBottom();
      try {
        const response = await api.post('/chat', { message });
        this.messages.push({ from: 'bot', text: response.data.reply || 'Tidak ada balasan.' });
      } catch (error) {
        console.error(error);
        this.messages.push({ from: 'bot', text: 'Gagal menghubungi server.' });
      } finally {
        this.loading = false;
        this.scrollToBottom();
      }
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const log = this.$refs.log;
        if (log) log.scrollTop = log.scrollHeight;
      });
    }
  }
};
</script>
