
const tex = "A      L      B      A      S      H      A";
const title = document.getElementById("title");
let ind = 0;

function typeLetter() {
  if (ind < tex.length) {
    title.textContent += tex[ind];
    ind++;
    setTimeout(typeLetter, 100); // نصف ثانية لكل حرف
  } else {
    // بعد انتهاء الكلمة، إعادة الكتابة بعد 1 ثانية
    setTimeout(() => {
      title.textContent = "";
      ind = 0;
      typeLetter();
    }, 1000);
  }
}

    // ابدأ الأنميشن عند تحميل الصفحة
  window.onload = typeLetter;
const slides = [
  {
    image: 'url("a3.jpg")',
  },
  {
    image: 'url("a1.jpg")',
  },
    {
    image: 'url("a2.jpg")',
  },
  {
    image: 'url("a4.jpg")',
  },
  {
    image: 'url("a5.jpg")',
  },
    {
    image: 'url("a6.jpg")',
  }
];

let currentSlide = 0;

function showSlide(index) {
  const slideshow = document.getElementById('slideshow');
  slideshow.style.backgroundImage = slides[index].image;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Start the slideshow
showSlide(currentSlide);
setInterval(nextSlide, 4000); // Change every 3 seconds

  const links = document.querySelectorAll('nav ul li a');
  const currentURL = window.location.href;

  links.forEach(link => {
    // Remove active class from all links
    link.classList.remove('active');

    // Add active class to the matching link
    if (link.href === currentURL) {
      link.classList.add('active');
    }
  });

      function switchLanguage(lang) {
      // Redirect to the right HTML page
      if (lang === "en") window.location.href = "index-en.html";
      if (lang === "ar") window.location.href = "index.html";
    }

const boxes = document.querySelectorAll('.box');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.intersectionRatio >= 0.05) {
      // يظهر تدريجيًا عند ظهور كامل العنصر
      entry.target.classList.add('visible');
    } else if (entry.intersectionRatio < 0.5) {
      // يبدأ الاختفاء التدريجي إذا أصبح أكثر من نصفه خارج الشاشة
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: [0, 0.5, 1] }); // يراقب الدخول والخروج والنقطة النصفيّة

boxes.forEach(box => observer.observe(box));

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });