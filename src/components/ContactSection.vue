<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', subject: '', message: '' })
const loading = ref(false)
const success = ref(false)

async function submit() {
  loading.value = true
  await new Promise(r => setTimeout(r, 1500))
  loading.value = false
  success.value = true
  form.value = { name: '', email: '', subject: '', message: '' }
  setTimeout(() => success.value = false, 5000)
}

const contactInfo = [
  { icon: 'fa-globe', label: 'Website', value: 'ducdev.work', href: 'https://ducdev.work' },
  { icon: 'fa-envelope', label: 'Email', value: 'ducdev.work@gmail.com', href: 'mailto:ducdev.work@gmail.com' },
  { icon: 'fa-map-marker-alt', label: 'Location', value: 'Hanoi, Vietnam', href: null },
]
</script>

<template>
  <section id="contact" class="section">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-16" data-aos="fade-up">
        <span class="section-tag">Get In Touch</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          Contact <span class="gradient-text">Me</span>
        </h2>
        <p class="text-slate-400 max-w-md mx-auto">Have a project in mind? Let's talk!</p>
      </div>

      <div class="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-14 items-start">
        <!-- Info -->
        <div data-aos="fade-right" data-aos-delay="100">
          <h3 class="text-2xl font-bold mb-4">Let's Work Together</h3>
          <p class="text-slate-400 mb-8 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            Drop me a message and I'll get back to you within 24 hours!
          </p>

          <div class="space-y-5 mb-8">
            <div v-for="info in contactInfo" :key="info.label" class="flex items-center gap-4">
              <div class="contact-icon">
                <i :class="'fas ' + info.icon"></i>
              </div>
              <div>
                <span class="block text-[0.7rem] text-slate-600 uppercase tracking-wider mb-0.5">{{ info.label }}</span>
                <component
                  :is="info.href ? 'a' : 'span'"
                  :href="info.href"
                  class="text-sm text-slate-200 font-medium hover:text-purple-400 transition-colors"
                >{{ info.value }}</component>
              </div>
            </div>
          </div>

          <div class="flex gap-3">
            <a href="#" class="social-cta"><i class="fab fa-github"></i> GitHub</a>
          </div>
        </div>

        <!-- Form -->
        <form @submit.prevent="submit" class="glass-card rounded-2xl p-5 sm:p-8" data-aos="fade-left" data-aos-delay="200">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="form-group">
              <label>Your Name</label>
              <input v-model="form.name" type="text" placeholder="John Doe" required />
            </div>
            <div class="form-group">
              <label>Your Email</label>
              <input v-model="form.email" type="email" placeholder="john@example.com" required />
            </div>
          </div>
          <div class="form-group">
            <label>Subject</label>
            <input v-model="form.subject" type="text" placeholder="Project discussion..." required />
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea v-model="form.message" rows="5" placeholder="Tell me about your project..." required></textarea>
          </div>
          <button type="submit" class="btn-primary w-full justify-center" :disabled="loading">
            <template v-if="loading">
              Sending... <i class="fas fa-spinner fa-spin"></i>
            </template>
            <template v-else>
              Send Message <i class="fas fa-paper-plane"></i>
            </template>
          </button>
          <Transition name="fade">
            <div v-if="success" class="success-msg mt-4">
              <i class="fas fa-check-circle"></i>
              Message sent! I'll get back to you soon.
            </div>
          </Transition>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-icon {
  width: 46px; height: 46px; min-width: 46px;
  background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.2);
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
  color: #8b5cf6; font-size: 1rem;
}
.social-cta {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 20px; border: 1px solid rgba(255,255,255,0.08);
  border-radius: 50px; font-size: 0.85rem; font-weight: 600;
  color: #94a3b8; transition: all 0.3s;
}
.social-cta:hover {
  border-color: #8b5cf6; color: #8b5cf6;
  background: rgba(139,92,246,0.08); transform: translateY(-2px);
}
.form-group { margin-bottom: 20px; }
.form-group label {
  display: block; font-size: 0.85rem; font-weight: 600;
  color: #94a3b8; margin-bottom: 8px;
}
.form-group input, .form-group textarea {
  width: 100%; background: rgba(255,255,255,0.04);
  border: 1.5px solid rgba(255,255,255,0.08); border-radius: 8px;
  padding: 12px 16px; font-family: 'Inter', sans-serif; font-size: 0.93rem;
  color: #f1f5f9; outline: none; resize: none; transition: border-color 0.3s;
}
.form-group input::placeholder, .form-group textarea::placeholder { color: #475569; }
.form-group input:focus, .form-group textarea:focus {
  border-color: #8b5cf6; background: rgba(139,92,246,0.05);
}
.success-msg {
  display: flex; align-items: center; gap: 10px;
  padding: 14px 20px; border-radius: 8px;
  background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.25);
  color: #10b981; font-size: 0.9rem; font-weight: 500;
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
