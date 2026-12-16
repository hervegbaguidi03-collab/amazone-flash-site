document.getElementById('y').textContent = new Date().getFullYear();

// Horaires (heure du Bénin, UTC+1) : 0 = dimanche … 6 = samedi
var HORAIRES = { 0: [10, 22], 1: [12, 22], 2: [10, 22], 3: [10, 22], 4: [10, 22], 5: [10, 22], 6: [10, 22] };
(function statut() {
  var el = document.getElementById('statut');
  var d = new Date(Date.now() + 3600000);
  var j = d.getUTCDay(), h = d.getUTCHours() + d.getUTCMinutes() / 60;
  var t = HORAIRES[j];
  if (h >= t[0] && h < t[1]) {
    el.textContent = 'Ouvert maintenant · jusqu’à ' + t[1] + 'h';
  } else {
    var prochain = h < t[0] ? t[0] : HORAIRES[(j + 1) % 7][0];
    el.textContent = 'Fermé pour le moment · réouverture à ' + prochain + 'h';
  }
})();

document.getElementById('order').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = new FormData(e.target);
  var msg = 'Bonjour AMAZONE FLASH,\n' +
    'Nom : ' + f.get('nom') + '\n' +
    'Service : ' + f.get('service') + '\n' +
    'Départ : ' + f.get('depart') + '\n' +
    'Arrivée : ' + f.get('arrivee') + '\n' +
    'Détails : ' + (f.get('details') || '-');
  window.open('https://wa.me/2290128492513?text=' + encodeURIComponent(msg), '_blank');
});

// Cache le bouton WhatsApp flottant quand le formulaire est à l'écran (il masquait le bouton d'envoi)
(function () {
  var wa = document.querySelector('.wa'), zone = document.getElementById('commander');
  if (!wa || !zone || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {
    wa.style.display = e[0].isIntersecting ? 'none' : '';
  }, { threshold: 0.15 }).observe(zone);
})();
