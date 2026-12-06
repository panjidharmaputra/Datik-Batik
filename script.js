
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

      // Formulir kontak (WhatsApp) — jalan di halaman beranda
      var contactForm = document.getElementById('contact-form');
      if (contactForm) {
        var contactResult = document.getElementById('contact-result');
        var nomorWA = '6282112703322';
        contactForm.addEventListener('submit', function (event) {
          event.preventDefault();
          var nama = document.getElementById('nama').value.trim();
          var kontak = document.getElementById('kontak').value.trim();
          var pesan = document.getElementById('pesan').value.trim();
          contactResult.className = 'contact-result';
          if (nama === '') {
            contactResult.textContent = 'Nama harus diisi dulu ya.';
            contactResult.classList.add('err');
            return;
          }
          if (kontak === '') {
            contactResult.textContent = 'Email atau nomor WA harus diisi dulu ya.';
            contactResult.classList.add('err');
            return;
          }
          if (pesan === '') {
            contactResult.textContent = 'Pesan tidak boleh kosong ya.';
            contactResult.classList.add('err');
            return;
          }
          var isiPesan =
            '*Pesan Datik Batik*\n\n' +
            'Nama: ' + nama + '\n' +
            'Kontak: ' + kontak + '\n\n' +
            'Pesan:\n' + pesan;
          var url = 'https://wa.me/' + nomorWA + '?text=' + encodeURIComponent(isiPesan);
          contactResult.textContent = 'Terima kasih, ' + nama + '! WhatsApp terbuka, tekan kirim di sana ya.';
          contactResult.classList.add('ok');
          window.open(url, '_blank');
          contactForm.reset();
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
  