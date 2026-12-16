document.getElementById('y').textContent = new Date().getFullYear();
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
