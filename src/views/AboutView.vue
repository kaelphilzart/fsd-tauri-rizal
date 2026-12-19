<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">Product information</p>
        <h1>About FSD Monitor</h1>
        <p>Ringkasan stack dan kapabilitas aplikasi monitoring ini.</p>
      </div>
    </div>

    <div class="info-grid">
      <article class="info-card">
        <span class="info-icon" aria-hidden="true">DEV</span>
        <h2>Creator Information</h2>
        <p>
          <strong>Nama:</strong> Muhammad Rizal Firdaus<br />
          <strong>Email:</strong>
          <a href="mailto:rizal@rizallab.com">rizal@rizallab.com</a>
        </p>
      </article>

      <article class="info-card">
        <span class="info-icon" aria-hidden="true">01</span>
        <h2>Live system metrics</h2>
        <p>
          Dashboard membaca metrik CPU, memory, dan disk dari monitoring API,
          lalu memperbaruinya otomatis setiap lima detik.
        </p>
      </article>

      <article class="info-card">
        <span class="info-icon" aria-hidden="true">02</span>
        <h2>Built for desktop</h2>
        <p>
          Antarmuka Vue 3 dan TypeScript berjalan di dalam aplikasi desktop
          Tauri, dengan layout responsif untuk ukuran layar yang berbeda.
        </p>
      </article>

      <article class="info-card">
        <span class="info-icon" aria-hidden="true">03</span>
        <h2>Secure session</h2>
        <p>
          Sesi memakai bearer token dari API, dan halaman aplikasi dilindungi
          dengan pemeriksaan autentikasi di router.
        </p>
      </article>

      <article class="info-card">
        <span class="info-icon" aria-hidden="true">04</span>
        <h2>Configurable API</h2>
        <p>
          URL layanan dapat diubah dari Settings dan disimpan lokal, sehingga
          aplikasi mudah diarahkan ke lingkungan development atau production.
        </p>
      </article>
    </div>
  </section>
</template>