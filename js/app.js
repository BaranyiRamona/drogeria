function includeHtml(name) {
fetch(`./${name}.html`)
.then(response => response.text())
.then(html => document.querySelector(name).innerHTML = html);}

// smink oldal banner

let banner = document.getElementById("sminkBanner");
let honap = new Date().getMonth() + 1;

if (honap >= 3 && honap <= 5) {
  banner.style.backgroundImage = "url('../img/tavasz_banner_smink.png)";
} else if (honap >= 6 && honap <= 8) {
  banner.style.backgroundImage = "url('../img/nyar_banner_smink.png)";
} else if (honap >= 9 && honap <= 11) {
  banner.style.backgroundImage = "url('../img/osz_banner_smink.png)";
} else {
  banner.style.backgroundImage = "url('../img/tel_banner.png')";
}