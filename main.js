/*la fonction couleurMode liée au bouton "changer l'eclairage"*/ 
function couleurMode() {
  var body = document.body;
  var bouton = document.getElementById("bouton");
  var accueil = document.querySelector(".home");
  var navLinks = document.querySelectorAll("nav a");


  body.classList.toggle("dark-mode");
  bouton.classList.toggle("dark-mode");
  accueil.classList.toggle("dark-mode");


  navLinks.forEach(link => {
    link.classList.toggle("dark-mode");
  });
};
/*le js du swiper*/ 
var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
  },
});
/*l'animation "typping"*/
document.querySelector(".typing-text").textContent = "L'aventure d'une vie";
/*le plugin gsap*/
gsap.registerPlugin(SplitText, ScrollTrigger);

let wrapper = document.querySelector(".Horizontal");
let text = document.querySelector(".Horizontal__text");
let split = SplitText.create(".Horizontal__text", { type: "chars, words" });

const scrollTween = gsap.to(text, {
  xPercent: -100,
  ease: "none",
  scrollTrigger: {
    trigger: wrapper,
    pin: true,
    end: "+=5000px",
    scrub: true
  }
});

split.chars.forEach((char) => {
  gsap.from(char, {
    yPercent: "random(-200, 200)",
    rotation: "random(-20, 20)",
    ease: "back.out(1.2)",
    scrollTrigger: {
      trigger: char,
      containerAnimation: scrollTween,
      start: "left 100%",
      end: "left 30%",
      scrub: 1
    }
  });
});


document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger, SplitText)
});
//récupération des éléments
async function searchAnime() {
  const q = document.getElementById('anime-query').value.trim();
  const status = document.getElementById('anime-status');
  const results = document.getElementById('anime-results');
  if (!q) return;
//interface pendant la recherche
  status.textContent = 'Recherche en cours...';
  results.innerHTML = '';
//requete graphQL pour filtrer la recherche et afficher le titre lepisode la date la description limage et le genre
  const query = 'query ($search: String) { Page(perPage: 5) { media(search: $search, type: ANIME) { title { romaji english } episodes averageScore startDate { year } description(asHtml: false) coverImage { medium } genres } } }';
//appel de l'api avec fetch
  try {
    const res = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: query,
        variables: { search: q }
      })
    });

    // réponse brut enregistrer dans la console.log pour deboguer
    const text = await res.text();
    console.log('Réponse brute :', text);

    const data = JSON.parse(text);

    // gestion des erreurs de l'api l'api retourne t-elle des erreurs la reponse est elle correct?
    if (data.errors) {
      status.textContent = 'Erreur API : ' + data.errors[0].message;
      return;
    }

    if (!data.data || !data.data.Page) {
      status.textContent = 'Réponse inattendue. Voir la console (F12).';
      return;
    }
//filtrage du contenu 
    const items = data.data.Page.media.filter(a =>
  !(a.genres || []).map(g => g.toLowerCase()).includes('hentai')
);

    if (!items.length) {
      status.textContent = 'Aucun résultat pour "' + q + '".';
      return;
    }
// création html(interface)
    status.textContent = '';
    results.innerHTML = items.map(a => {
      const title = a.title.english || a.title.romaji;
      const desc = a.description
        ? a.description.replace(/<[^>]+>/g, '').slice(0, 200) + '...'
        : 'Pas de description.';
      const score = a.averageScore ? a.averageScore + '/100' : 'N/A';
      const eps   = a.episodes    ? a.episodes + ' épisodes' : '?';
      const year  = a.startDate?.year || '?';
      const genre = (a.genres || []).slice(0, 2).join(', ');

      return `
        <div style="display:flex;gap:12px;margin-bottom:16px">
          <img src="${a.coverImage.medium}"
               style="width:70px;height:100px;object-fit:cover;border-radius:6px" />
          <div>
            <strong>${title}</strong><br>
            <small>${year} · ${eps} · ${score} · ${genre}</small><br>
            <p style="font-size:13px;margin:4px 0">${desc}</p>
          </div>
        </div>`;
    }).join('');
//gestion des erreurs réseau
  } catch(e) {
    status.textContent = 'Erreur : ' + e.message;
    console.error(e);
  }
}