/* =========================================================
   DATA FOTO & SURAT (MUDAH DIEDIT)
   - Ganti 'file' sesuai nama foto di dalam folder assets/
   - Jika file foto belum ada, website otomatis menampilkan
     placeholder rapi tanpa error.
   ========================================================= */
const PHOTO_COLLECTION = [
  // Kategori: "pacarku" (Galeri foto pacarku)
  {
    file: "assets/dia-utama.jpg",
    category: "pacarku",
    label: "arsip 01",
    caption: "baju kecil aku suka baju ini, entah kenapa kamu keliatan lucu banget pas pake ini."
  },
  {
    file: "assets/dia-2.jpg",
    category: "pacarku",
    label: "arsip 02",
    caption: "yang ini juga aku suka, bukan cuma bajunya, tapi orang yang make."
  },
  {
    file: "assets/dia-3.jpg",
    category: "pacarku",
    label: "arsip 03",
    caption: "foto ini sederhana, tapi aku suka banget ngeliatnya."
  },
  {
    file: "assets/dia-4.jpg",
    category: "pacarku",
    label: "arsip 04",
    caption: "kadang aku bingung sendiri, kok bisa ya ada orang yang secantik ini?"
  },
  {
    file: "assets/dia-5.jpg",
    category: "pacarku",
    label: "arsip 05",
    caption: "aku suka cara kamu senyum di foto ini."
  },
  {
    file: "assets/dia-6.jpg",
    category: "pacarku",
    label: "arsip 06",
    caption: "foto ini punya tempat sendiri di kepala aku."
  },

  // Kategori: "kita" (Foto kita berdua)
  {
    file: "assets/kita-1.jpg",
    category: "kita",
    label: "momen 01",
    caption: "aku suka foto ini, karena di sini ada kita."
  },
  {
    file: "assets/kita-2.jpg",
    category: "kita",
    label: "momen 02",
    caption: "beberapa hal sederhana yang ternyata jadi kenangan favorit aku."
  },
  {
    file: "assets/kita-3.jpg",
    category: "kita",
    label: "momen 03",
    caption: "gaya apa pun tetep seru kalau bareng kamu."
  },
  {
    file: "assets/kita-4.jpg",
    category: "kita",
    label: "momen 04",
    caption: "senyum kamu di sini bikin suasana langsung terasa hangat."
  },
  {
    file: "assets/kita-5.jpg",
    category: "kita",
    label: "momen 05",
    caption: "hal-hal kecil kayak gini yang selalu pengen aku simpen lama."
  },
  {
    file: "assets/kita-6.jpg",
    category: "kita",
    label: "momen 06",
    caption: "nggak perlu tempat mewah, duduk sebelahan aja udah cukup."
  },
  {
    file: "assets/kita-7.jpg",
    category: "kita",
    label: "momen 07",
    caption: "aku suka foto ini, karena di sini ada kita."
  },
  {
    file: "assets/kita-8.jpg",
    category: "kita",
    label: "momen 08",
    caption: "semoga masih banyak foto lain yang bisa kita simpan."
  }
];

/* =========================================================
   ISI SURAT KECIL (MUDAH DIEDIT)
   ========================================================= */
const LETTER_PARAGRAPHS = [
  "Aku mungkin nggak selalu bisa menjelaskan semuanya dengan kata-kata. Tapi aku harap kamu tahu kalau aku suka banyak hal dari kamu. Cara kamu senyum, cara kamu cerita, hal-hal kecil yang mungkin bahkan nggak kamu sadari.",
  "Dan kalau suatu hari kamu ngerasa biasa aja, coba buka website ini lagi. Biar kamu ingat, ada seseorang yang melihat kamu lebih dari sekadar cantik."
];

/* =========================================================
   INISIALISASI HALAMAN & INTERAKSI
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const introScreen = document.getElementById("intro-screen");
  const openBtn = document.getElementById("open-btn");
  const mainWrapper = document.getElementById("main-wrapper");

  const soloGrid = document.getElementById("solo-gallery-grid");
  const coupleGrid = document.getElementById("couple-gallery-grid");

  const modal = document.getElementById("photo-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalMedia = document.getElementById("modal-media");
  const modalCategory = document.getElementById("modal-category");
  const modalCaption = document.getElementById("modal-caption");
  const modalCounter = document.getElementById("modal-counter");

  const toggleLetterBtn = document.getElementById("toggle-letter-btn");
  const closeLetterBtn = document.getElementById("close-letter-btn");
  const letterPaper = document.getElementById("letter-paper");
  const letterBody = document.getElementById("letter-body");

  let lastFocusedElement = null;

  // Helper membuat placeholder rapi jika file foto belum ditaruh di folder assets/
  function createPlaceholderNode(filePath, titleText = "Ruang Foto") {
    const box = document.createElement("div");
    box.className = "photo-placeholder";

    const title = document.createElement("span");
    title.className = "photo-placeholder-title";
    title.textContent = titleText;

    const path = document.createElement("span");
    path.className = "photo-placeholder-path";
    path.textContent = `Taruh foto di: ${filePath}`;

    box.appendChild(title);
    box.appendChild(path);
    return box;
  }

  // Pasang fallback gambar pada foto hero utama
  document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (parent) {
        const placeholder = createPlaceholderNode(
          img.getAttribute("src") || "assets/dia-utama.jpg",
          img.getAttribute("data-fallback-label") || "Foto Utama"
        );
        img.replaceWith(placeholder);
      }
    });
  });

  // Render galeri terpisah berdasarkan kategori
  const soloPhotos = PHOTO_COLLECTION.filter((item) => item.category === "pacarku");
  const couplePhotos = PHOTO_COLLECTION.filter((item) => item.category === "kita");

  function renderGalleryItem(item, index, total, type) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = type === "solo" ? "solo-card" : "polaroid-card";
    card.setAttribute("aria-label", `Lihat foto ${item.label}`);

    const mediaWrap = document.createElement("div");
    mediaWrap.className = type === "solo" ? "solo-card-media" : "polaroid-media";

    const img = document.createElement("img");
    img.src = item.file;
    img.alt = item.label;
    img.loading = "lazy";

    let imageAvailable = true;
    img.addEventListener("error", () => {
      imageAvailable = false;
      const placeholder = createPlaceholderNode(item.file, item.label);
      img.replaceWith(placeholder);
    });

    mediaWrap.appendChild(img);
    card.appendChild(mediaWrap);

    if (type === "solo") {
      const footer = document.createElement("div");
      footer.className = "solo-card-footer";

      const lbl = document.createElement("span");
      lbl.textContent = item.label;

      const hint = document.createElement("span");
      hint.className = "solo-card-hint";
      hint.textContent = "baca catatan →";

      footer.appendChild(lbl);
      footer.appendChild(hint);
      card.appendChild(footer);
    } else {
      const lbl = document.createElement("span");
      lbl.className = "polaroid-label";
      lbl.textContent = item.label;
      card.appendChild(lbl);
    }

    card.addEventListener("click", () => {
      openPhotoModal(item, index + 1, total, imageAvailable);
    });

    return card;
  }

  soloPhotos.forEach((item, idx) => {
    soloGrid.appendChild(renderGalleryItem(item, idx, soloPhotos.length, "solo"));
  });

  couplePhotos.forEach((item, idx) => {
    coupleGrid.appendChild(renderGalleryItem(item, idx, couplePhotos.length, "couple"));
  });

  // Buka & tutup modal detail foto
  function openPhotoModal(item, currentNumber, totalCount, imageAvailable) {
    lastFocusedElement = document.activeElement;
    modalMedia.innerHTML = "";

    if (imageAvailable) {
      const fullImg = document.createElement("img");
      fullImg.src = item.file;
      fullImg.alt = item.label;
      fullImg.addEventListener("error", () => {
        modalMedia.innerHTML = "";
        modalMedia.appendChild(createPlaceholderNode(item.file, item.label));
      });
      modalMedia.appendChild(fullImg);
    } else {
      modalMedia.appendChild(createPlaceholderNode(item.file, item.label));
    }

    modalCategory.textContent =
      item.category === "pacarku" ? `tentang kamu · ${item.label}` : `kita berdua · ${item.label}`;
    modalCaption.textContent = `“${item.caption}”`;
    modalCounter.textContent = `${currentNumber} dari ${totalCount}`;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closePhotoModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  modalCloseBtn.addEventListener("click", closePhotoModal);
  modalBackdrop.addEventListener("click", closePhotoModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closePhotoModal();
    }
  });

  // Render isi surat & kontrol buka/tutup surat
  LETTER_PARAGRAPHS.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });

  function openLetter() {
    letterPaper.hidden = false;
    toggleLetterBtn.setAttribute("aria-expanded", "true");
    toggleLetterBtn.textContent = "tutup surat";
    letterPaper.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function closeLetter() {
    letterPaper.hidden = true;
    toggleLetterBtn.setAttribute("aria-expanded", "false");
    toggleLetterBtn.textContent = "baca sebentar";
  }

  toggleLetterBtn.addEventListener("click", () => {
    if (letterPaper.hidden) {
      openLetter();
    } else {
      closeLetter();
    }
  });

  closeLetterBtn.addEventListener("click", closeLetter);

  // Transisi halaman pembuka -> halaman utama
  openBtn.addEventListener("click", () => {
    introScreen.classList.add("is-leaving");
    mainWrapper.classList.remove("hidden");
    mainWrapper.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      mainWrapper.classList.add("is-visible");
      revealVisibleSections();
    });

    setTimeout(() => {
      introScreen.style.display = "none";
    }, 900);
  });

  // Animasi fade-in section saat di-scroll + active nav link
  const revealElements = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function revealVisibleSections() {
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  window.addEventListener(
    "scroll",
    () => {
      let currentId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute("id") || "";
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );
});
