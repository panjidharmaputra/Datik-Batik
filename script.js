
    (function () {
      var button = document.querySelector('.menu-btn');
      var nav = document.getElementById('nav');
      button.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      });
      nav.addEventListener('click', function (event) {
        if (event.target.tagName === 'A') {
          nav.classList.remove('open');
          button.setAttribute('aria-expanded', 'false');
          button.setAttribute('aria-label', 'Buka menu');
        }
      });


      // Tombol kembali ke atas (jalan di semua halaman)
      var toTop = document.createElement('button');
      toTop.className = 'to-top';
      toTop.type = 'button';
      toTop.textContent = 'Ke atas';
      document.body.appendChild(toTop);
      toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      window.addEventListener('scroll', function () {
        if (window.scrollY > 600) { toTop.classList.add('show'); }
        else { toTop.classList.remove('show'); }
      }, { passive: true });

      // Formulir kontak (Web3Forms) — jalan di halaman beranda
      var contactForm = document.getElementById('contact-form');
      if (contactForm) {
        var contactResult = document.getElementById('contact-result');
        contactForm.addEventListener('submit', function (event) {
          event.preventDefault();
          var button = contactForm.querySelector('button[type="submit"]');
          button.disabled = true;
          button.textContent = 'Mengirim...';
          contactResult.textContent = '';
          contactResult.className = 'contact-result';
          fetch(contactForm.action, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(contactForm)
          }).then(function (response) {
            var type = response.headers.get('content-type') || '';
            if (type.indexOf('application/json') === -1) {
              // Web3Forms membalas halaman error HTML kalau access key belum valid
              var badKey = new Error('bad-key');
              badKey.isBadKey = true;
              throw badKey;
            }
            return response.json();
          }).then(function (data) {
            if (data.success) {
              contactResult.textContent = 'Pesanmu terkirim. Terima kasih, kami balas secepatnya.';
              contactResult.classList.add('ok');
              contactForm.reset();
            } else {
              contactResult.textContent = 'Pesan belum terkirim: ' + (data.message || 'coba lagi sebentar lagi.');
              contactResult.classList.add('err');
            }
            button.disabled = false;
            button.textContent = 'Kirim pesan';
          }).catch(function (err) {
            if (err && err.isBadKey) {
              contactResult.textContent = 'Pesan belum terkirim: access key Web3Forms belum valid. Cek lagi key-nya di dashboard.';
              contactResult.classList.add('err');
              button.disabled = false;
              button.textContent = 'Kirim pesan';
              return;
            }
            // Jaringan gagal: kirim cara biasa supaya tetap sampai
            contactForm.submit();
          });
        });
      }
      var form = document.getElementById('motif-form');
      if (!form) { return; }
      var result = document.getElementById('motif-result');
      var recommendations = {
        tenang: {
          harian: ['Bambu', 'Ritme ruas bambu terasa ringan, luwes, dan mudah dipadukan untuk keseharian.'],
          acara: ['Anggrek Vanda Douglas', 'Lekuk bunga memberi aksen organik yang anggun untuk suasana istimewa.'],
          kerja: ['Bambu', 'Susunan garis yang rapi memberi kesan tenang sekaligus terstruktur.']
        },
        hangat: {
          harian: ['Kopi', 'Motif kopi membawa suasana akrab dan dekat dengan budaya berkumpul.'],
          acara: ['Kacang', 'Bentuk hasil bumi yang dekoratif menghadirkan karakter hangat dan berbeda.'],
          kerja: ['Kopi', 'Irama motif yang bersahaja cocok untuk tampilan kerja yang tidak kaku.']
        },
        tegas: {
          harian: ['Rumah Blandongan', 'Bentuk arsitekturalnya memberi identitas kuat pada tampilan sederhana.'],
          acara: ['Rumah Blandongan', 'Geometri bangunan tradisional tampil tegas dan mudah dikenali.'],
          kerja: ['Bambu', 'Garis berulang yang teratur terasa bersih, kuat, dan profesional.']
        }
      };
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var mood = document.getElementById('mood').value;
        var use = document.getElementById('use').value;
        var match = recommendations[mood][use];
        result.innerHTML = '<strong>' + match[0] + '</strong><p>' + match[1] + '</p>';
      });
    }());
  