<template>
  <div class="page-topbar">
    <div class="flex items-center gap-3">
      <!-- Hamburger (mobile only) -->
      <button @click="sidebarState.open = true" class="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
      <span class="text-sm text-slate-500">{{ title }}</span>
    </div>

    <div class="flex items-center gap-3">
      <!-- Sistem Aktif -->
      <div class="hidden sm:flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-green-500"></div>
        <span class="text-sm text-slate-600">Sistem Aktif</span>
      </div>

      <!-- Profile -->
      <div class="relative" ref="profileRef">
        <button
          @click="open = !open"
          class="flex items-center gap-2 pl-3 border-l border-slate-200 hover:opacity-80 transition-opacity"
        >
          <div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {{ initial }}
          </div>
          <div class="text-left hidden sm:block">
            <div class="text-sm font-medium text-slate-800 leading-tight">{{ userName }}</div>
            <div class="text-xs text-slate-400 leading-tight">{{ userEmail }}</div>
          </div>
          <svg class="w-4 h-4 text-slate-400 shrink-0" :class="open ? 'rotate-180' : ''" style="transition: transform 0.15s" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>

        <!-- Dropdown -->
        <transition name="fade-down">
          <div v-if="open" class="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-lg border border-slate-100 z-50 overflow-hidden">
            <div class="px-4 py-3.5 bg-slate-50 border-b border-slate-100">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
                  {{ initial }}
                </div>
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-slate-900 truncate">{{ userName }}</div>
                  <div class="text-xs text-slate-500 truncate">{{ userEmail }}</div>
                </div>
              </div>
            </div>
            <div class="p-2">
              <button
                @click="logout"
                class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
              >
                <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
                Keluar
              </button>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import { sidebarState } from '../sidebarState';

export default {
  props: {
    title: { type: String, required: true }
  },
  data() {
    const token = localStorage.getItem('token');
    let email = '', name = 'Admin';
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        email = payload.email || '';
        if (email) name = email.split('@')[0];
      } catch {}
    }
    return { open: false, userName: name, userEmail: email, sidebarState };
  },
  computed: {
    initial() {
      return this.userName.charAt(0).toUpperCase();
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('token');
      this.$router.push('/login');
    },
    handleOutside(e) {
      if (this.$refs.profileRef && !this.$refs.profileRef.contains(e.target)) {
        this.open = false;
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.handleOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleOutside);
  }
};
</script>

<style scoped>
.fade-down-enter-active, .fade-down-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}
.fade-down-enter-from, .fade-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
