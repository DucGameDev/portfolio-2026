<script setup>
const links = ['home','about','skills','experience','projects','contact']

function goTo(id) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-white/[0.08] py-10 relative z-10">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 text-center">
      <div class="font-code text-2xl font-bold mb-2">
        <span class="text-cyan-400">&lt;</span>
        <span class="gradient-text">ducdev</span>
        <span class="text-cyan-400">/&gt;</span>
      </div>
      <a href="https://ducdev.work" class="text-xs text-slate-600 hover:text-purple-400 transition-colors mb-4 inline-block tracking-widest">
        ducdev.work
      </a>
      <p class="text-sm text-slate-600 mb-5 mt-2">
        Built with <span class="text-red-400">♥</span> using Vue 3 + Vite + Tailwind CSS
      </p>
      <div class="flex justify-center flex-wrap gap-6 mb-6">
        <button
          v-for="link in links" :key="link"
          @click="goTo(link)"
          class="text-sm text-slate-600 hover:text-purple-400 transition-colors capitalize"
        >{{ link }}</button>
      </div>
      <p class="text-xs text-slate-700">© 2026 Nguyen Minh Duc — ducdev.work. All rights reserved.</p>
    </div>
  </footer>
</template>
