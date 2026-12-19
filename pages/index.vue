<script setup lang="ts">
const features = [
  { title: 'Plan in minutes', text: 'Drag tasks into a weekly board and see the whole team at a glance.' },
  { title: 'Stay in sync', text: 'Everyone sees updates instantly, on desktop and on mobile.' },
  { title: 'Ship on time', text: 'Reminders and clear owners mean fewer dropped balls.' },
]
const plans = [
  { name: 'Free', price: '$0', items: ['1 board', 'Up to 3 people'] },
  { name: 'Team', price: '$12', items: ['Unlimited boards', 'Up to 20 people', 'Priority support'], featured: true },
  { name: 'Business', price: '$29', items: ['Everything in Team', 'SSO', 'Audit log'] },
]
const faqs = [
  { q: 'Is this a real product?', a: 'No. Tidyboard is a made-up sample used to show a responsive Nuxt 3 landing page.' },
  { q: 'Can the form send email?', a: 'In this demo it validates only. A real project would call an API route.' },
]
</script>

<template>
  <div>
    <header class="nav"><strong>Tidyboard</strong><a href="#contact" class="btn small">Get a demo</a></header>
    <main>
      <section class="hero">
        <h1>Team planning that stays out of your way</h1>
        <p>A sample landing page built with Nuxt 3, Vue 3 and TypeScript.</p>
        <a href="#contact" class="btn">Request a demo</a>
      </section>
      <section class="grid" aria-labelledby="f"><h2 id="f" class="sr">Features</h2>
        <article v-for="f in features" :key="f.title" class="card"><h3>{{ f.title }}</h3><p>{{ f.text }}</p></article>
      </section>
      <section aria-labelledby="p"><h2 id="p">Pricing</h2>
        <div class="grid">
          <article v-for="p in plans" :key="p.name" class="card" :class="{ featured: p.featured }">
            <h3>{{ p.name }}</h3><p class="price">{{ p.price }}<span>/user/month</span></p>
            <ul><li v-for="i in p.items" :key="i">{{ i }}</li></ul>
          </article>
        </div>
      </section>
      <section aria-labelledby="q"><h2 id="q">FAQ</h2>
        <details v-for="f in faqs" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </section>
      <section id="contact" aria-labelledby="c"><h2 id="c">Request a demo</h2><ContactForm /></section>
    </main>
    <footer>Sample project. Not a real product.</footer>
  </div>
</template>
