// main.js — Titik masuk situs: render halaman sesuai hash, lalu render ulang
// setiap kali hash berubah.
import { render } from "./views.js";

window.addEventListener("hashchange", render);
render();
