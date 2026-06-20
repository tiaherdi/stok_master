<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="flex flex-col items-center mb-8">
        <div class="bg-blue-600 rounded-2xl p-3 mb-3">
          <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V7"/>
          </svg>
        </div>
        <div class="text-xl font-bold text-slate-900">StokMaster</div>
        <div class="text-sm text-slate-400">Manajemen Stok</div>
      </div>

      <div class="card p-8">
        <h2 class="text-lg font-semibold text-slate-900 mb-1">Masuk ke akun Anda</h2>
        <p class="text-sm text-slate-500 mb-6">Gunakan email dan password Anda</p>
        <form @submit.prevent="submit" class="space-y-4">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">Email</label>
            <input v-model="email" type="email" required class="w-full" placeholder="admin@example.com" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1.5">Password</label>
            <div class="relative">
              <input v-model="password" :type="showPass ? 'text' : 'password'" required class="w-full pr-10" placeholder="••••••••" />
              <button type="button" @click="showPass = !showPass" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                <!-- Eye open -->
                <svg v-if="!showPass" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <!-- Eye closed -->
                <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>
          <p v-if="error" class="text-sm text-red-500">{{ error }}</p>
          <button type="submit" class="btn-primary w-full justify-center flex">Masuk</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api';
export default {
  data() { return { email: '', password: '', error: '', showPass: false }; },
  methods: {
    async submit() {
      try {
        const r = await api.post('/auth/login', { email: this.email, password: this.password });
        localStorage.setItem('token', r.data.token);
        this.$router.push('/dashboard');
      } catch (e) {
        this.error = e.response?.data?.error || 'Login failed';
      }
    }
  }
};
</script>
