console.log("Script Loaded");

/* ================= NAVBAR TOGGLE ================= */

const toggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (toggle && navMenu) {
  toggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    toggle.classList.toggle("active");
  });
}


/* ================= NEXT MATCH COUNTDOWN ================= */

const countdownEl = document.getElementById("countdown");

if (countdownEl) {

  fetch("assets/data/matches.json")
    .then(response => response.json())
    .then(data => {

      if (!data || data.length === 0) {
        countdownEl.innerHTML = "Jadwal belum tersedia";
        return;
      }

      const nextMatch = data[0];
      const matchDate = new Date(nextMatch.date).getTime();

      const timer = setInterval(() => {

        const now = new Date().getTime();
        const distance = matchDate - now;

        if (distance <= 0) {
          clearInterval(timer);
          countdownEl.innerHTML = "Pertandingan Dimulai!";
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownEl.innerHTML =
          `${days} Hari ${hours} Jam ${minutes} Menit ${seconds} Detik`;

      }, 1000);

    })
    .catch(error => {
      console.log("Error loading matches:", error);
      countdownEl.innerHTML = "Gagal memuat jadwal";
    });
}


/* ================= HOME NEWS PREVIEW ================= */

const homeNewsContainer = document.getElementById("home-news-container");

if (homeNewsContainer) {

  fetch("assets/data/news.json")
    .then(res => res.json())
    .then(news => {

      homeNewsContainer.innerHTML = "";

      news.slice(0, 2).forEach(item => {

        const card = document.createElement("div");
        card.classList.add("news-card");

        card.innerHTML = `
          <img src="${item.image}" alt="${item.title}">
          <div class="content">
            <h4>${item.title}</h4>
            <p>${item.date}</p>
          </div>
        `;

        card.addEventListener("click", () => {
          window.location.href = `news-detail.html?id=${item.id}`;
        });

        homeNewsContainer.appendChild(card);

      });

    })
    .catch(error => {
      console.log("Error loading home news:", error);
    });
}


/* ================= NEWS PAGE ================= */

const newsContainer = document.getElementById("news-container");

if (newsContainer) {

  fetch("assets/data/news.json")
    .then(res => res.json())
    .then(news => {

      newsContainer.innerHTML = "";

      news.forEach(item => {

        const card = document.createElement("div");
        card.classList.add("news-card");

        card.innerHTML = `
          <img src="${item.image}" alt="${item.title}">
          <div class="content">
            <h4>${item.title}</h4>
            <p class="news-date">${item.date}</p>
            <p>${item.content.substring(0, 100)}...</p>
          </div>
        `;

        card.addEventListener("click", () => {
          window.location.href = `news-detail.html?id=${item.id}`;
        });

        newsContainer.appendChild(card);

      });

    })
    .catch(error => {
      console.log("Error loading news page:", error);
      newsContainer.innerHTML = "<h2>Gagal memuat berita</h2>";
    });
}


/* ================= NEWS DETAIL ================= */

const newsDetail = document.getElementById("news-detail");

if (newsDetail) {

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    newsDetail.innerHTML = "<h2>ID tidak ditemukan</h2>";
  } else {

    fetch("assets/data/news.json")
      .then(res => res.json())
      .then(news => {

        const article = news.find(item => String(item.id) === String(id));

        if (!article) {
          newsDetail.innerHTML = "<h2>Berita tidak ditemukan</h2>";
        } else {
          newsDetail.innerHTML = `
            <h2>${article.title}</h2>
            <p class="news-date">${article.date}</p>
            <img src="${article.image}" alt="${article.title}">
            <p class="full-content">${article.content}</p>
            <br>
            <a href="news.html" style="color:#c00000;">← Kembali ke Berita</a>
          `;
        }

      })
      .catch(error => {
        console.log("FETCH ERROR:", error);
        newsDetail.innerHTML = "<h2>Gagal memuat berita</h2>";
      });

  }
}
