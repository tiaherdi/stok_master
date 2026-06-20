<template>
  <!-- Backdrop (mobile only) -->
  <div
    v-if="sidebarState.open"
    @click="sidebarState.open = false"
    class="fixed inset-0 bg-black/50 z-40 md:hidden"
  ></div>

  <aside :class="[
    'w-64 shrink-0 bg-[#0f172a] text-white h-screen flex flex-col py-8 px-4',
    'fixed top-0 left-0 z-50 transition-transform duration-300',
    'md:sticky md:translate-x-0',
    sidebarState.open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
  ]">
    <!-- Logo -->
    <div class="flex flex-col flex-1 min-h-0">
      <div class="flex items-center gap-3 px-3 pb-6 mb-6 border-b border-slate-800">
        <div class="bg-blue-600 rounded-xl p-2">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0v10l-8 4m0-10L4 7m8 10V7"/>
          </svg>
        </div>
        <div>
          <div class="font-bold text-base leading-tight">StokMaster</div>
          <div class="text-xs text-slate-400">Manajemen Stok</div>
        </div>
        <!-- Close button mobile -->
        <button @click="sidebarState.open = false" class="ml-auto md:hidden text-slate-400 hover:text-white">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <p class="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3">Menu</p>
      <nav class="space-y-1 overflow-y-auto flex-1">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="sidebarState.open = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
          :class="$route.path === item.to
            ? 'bg-blue-600 text-white'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'"
        >
          <span class="w-5 h-5 shrink-0" v-html="item.icon"></span>
          <span>{{ item.label }}</span>
          <svg v-if="$route.path === item.to" class="ml-auto w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </router-link>
      </nav>
    </div>

    <!-- Profile + Logout -->
    <div class="border-t border-slate-800 pt-4">
      <div class="flex items-center gap-3 px-3 mb-3">
        <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold shrink-0">A</div>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium truncate">Admin</div>
          <div class="text-xs text-slate-400">Sistem Stok v1.0</div>
        </div>
      </div>
      <button @click="logout" class="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors text-sm">
        <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
        </svg>
        Keluar
      </button>
    </div>
  </aside>
</template>

<script>
import { sidebarState } from '../sidebarState';

export default {
  data() {
    return {
      sidebarState,
      navItems: [
        { to: '/dashboard', label: 'Dashboard', icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="3" width="7" height="7" rx="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="14" width="7" height="7" rx="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="14" width="7" height="7" rx="1" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
        { to: '/resi', label: 'Input Resi', icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>' },
        { to: '/stock', label: 'Manajemen Stok', icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>' },
        { to: '/products', label: 'Master Produk', icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V7"/></svg>' },
        { to: '/chat', label: 'Live Chat AI', icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>' }
      ]
    };
  },
  methods: {
    logout() {
      localStorage.removeItem('token');
      this.$router.push('/login');
    }
  }
};
</script>
