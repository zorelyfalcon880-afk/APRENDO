/* =====================================================================
   APRENDO · tipos/vida.js
   Tipos: vestir (muñeco según el clima), formulario (llenar datos),
   marcar (teléfono de emergencia), instrucciones (seguir órdenes).
   ===================================================================== */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;

  /* ---- VESTIR al muñeco o muñeca ---- */
  const LUGAR = { cabeza: "en la cabeza", cuello: "en el cuello", torso: "en el cuerpo", piernas: "en las piernas", pies: "en los pies", mano: "en la mano" };
  function figura(tipo) {
    const pelo = tipo === "muneca"
      ? "<path d='M58 40 Q60 6 100 8 Q140 6 142 40 L146 92 Q132 70 132 46 Q100 30 68 46 Q68 70 54 92Z' fill='#4a3426'/>"
      : "<path d='M62 40 Q64 10 100 10 Q136 10 138 40 Q120 26 100 28 Q80 26 62 40Z' fill='#3a2a20'/>";
    return `<svg viewBox='0 0 200 400' class='figura' aria-hidden='true'>
      <rect x='86' y='72' width='28' height='22' fill='#d9a27c'/>
      <circle cx='100' cy='46' r='38' fill='#e3b08b' stroke='#a9785a' stroke-width='2'/>${pelo}
      <circle cx='86' cy='48' r='4' fill='#222'/><circle cx='114' cy='48' r='4' fill='#222'/>
      <path d='M86 62 Q100 74 114 62' stroke='#8a3b2b' stroke-width='3' fill='none' stroke-linecap='round'/>
      <rect x='62' y='92' width='76' height='120' rx='20' fill='#f2d6c4' stroke='#c79f86' stroke-width='2'/>
      <rect x='36' y='98' width='22' height='110' rx='11' fill='#e3b08b'/><rect x='142' y='98' width='22' height='110' rx='11' fill='#e3b08b'/>
      <rect x='70' y='206' width='26' height='150' rx='12' fill='#e3b08b'/><rect x='104' y='206' width='26' height='150' rx='12' fill='#e3b08b'/>
      <ellipse cx='82' cy='362' rx='20' ry='9' fill='#c98f6c'/><ellipse cx='118' cy='362' rx='20' ry='9' fill='#c98f6c'/></svg>`;
  }
  A.TIPOS.vestir = function (ex, ctx) {
    const puestos = {};
    let tipo = A.pick(["muneco", "muneca"]);
    const mu = el("div", { class: "muneco", "data-zone": "1", tabindex: "0", role: "button", "aria-label": "Muñeco para vestir" });
    const pintarFigura = () => {
      mu.innerHTML = figura(tipo);
      Object.entries(puestos).forEach(([slot, p]) => mu.append(el("div", { class: "slot s-" + slot }, A.img(p.img, { alt: p.t }))));
      ex.slots.forEach((s) => { if (!puestos[s]) mu.append(el("div", { class: "slot vacio s-" + s, "aria-hidden": "true" }, "?")); });
    };
    pintarFigura();
    const armario = el("div", { class: "armario" });
    A.shuffle(ex.prendas).forEach((p) => {
      const b = btn(A.Motor.contenido(p), null, "op ficha", { "data-item": "1", "aria-label": p.t });
      b._p = p;
      if (p.ok && ex.slots.includes(p.slot)) b.dataset.ok = "1";
      armario.append(b);
    });
    const poner = (b) => {
      if (ctx.resuelto) return;
      const p = b._p;
      if (!p.ok) { b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi"); return ctx.intento(p.porque || p.t + " no es para este clima."); }
      if (!ex.slots.includes(p.slot)) return ctx.intento("Hoy no necesitas nada " + LUGAR[p.slot] + ".");
      if (puestos[p.slot]) return ctx.parcial("Ya tiene algo " + LUGAR[p.slot] + ". Busca otra parte del cuerpo.");
      puestos[p.slot] = p; b.disabled = true; b.removeAttribute("data-item"); b.classList.add("usada");
      A.$$("[data-ok]", armario).forEach((x) => { if (x._p.slot === p.slot) delete x.dataset.ok; });
      pintarFigura();
      if (ex.slots.every((s) => puestos[s])) ctx.correcto(ex.explica || "Está bien vestido para el clima.");
      else ctx.parcial("¡Bien! " + p.t + " va " + LUGAR[p.slot] + ".");
    };
    ctx.cuerpo.append(el("div", { class: "vestir" },
      el("div", { class: "vestir-fig" }, el("div", { class: "clima" }, A.img(ex.climaImg, { cls: "clima-img" }), el("strong", {}, ex.climaTxt)), mu,
        btn("🔄 Cambiar muñeco", () => { tipo = tipo === "muneco" ? "muneca" : "muneco"; pintarFigura(); }, "btn sec")),
      el("div", {}, el("p", { class: "ayuda-txt" }, "Arrastra la ropa al muñeco o tócala. Necesita " + ex.slots.length + " prendas."), armario)));
    A.dnd(ctx.cuerpo, { onTap: poner, onDrop: (b) => poner(b) });
  };

  /* ---- FORMULARIO: copiar datos en un formulario ---- */
  A.TIPOS.formulario = function (ex, ctx) {
    const campos = ex.campos;
    const tarjeta = ex.tarjeta === false ? null : el("div", { class: "tarjeta-datos", "aria-label": "Datos para copiar" },
      el("div", { class: "td-foto", "aria-hidden": "true" }, ex.persona.avatar || "🧑"),
      el("dl", {}, campos.map((c) => [el("dt", {}, c.t), el("dd", {}, ex.persona[c.k])])));
    const form = el("form", { class: "formulario", novalidate: true, onsubmit: (e) => { e.preventDefault(); revisar(); } });
    campos.forEach((c, i) => form.append(el("label", { class: "campo" }, el("span", {}, c.t),
      el("input", { name: c.k, type: c.num ? "tel" : "text", inputmode: c.num ? "numeric" : "text", autocomplete: "off", autocapitalize: "words", "data-i": i }))));
    form.append(el("div", { class: "fila-btns" }, el("button", { type: "submit", class: "btn" }, "✔ Revisar")));
    function revisar() {
      if (ctx.resuelto) return;
      let mal = null;
      campos.forEach((c) => {
        const inp = form.elements[c.k];
        const ok = A.norm(inp.value).replace(/[\s-]/g, "") === A.norm(ex.persona[c.k]).replace(/[\s-]/g, "");
        inp.classList.toggle("revisar", !ok); inp.classList.toggle("ok", ok);
        inp.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok && !mal) mal = c;
      });
      if (!mal) ctx.correcto(ex.explica || "Llenaste bien todos los datos.");
      else { ctx.intento("Revisa el dato: " + mal.t + "."); form.elements[mal.k].focus(); }
    }
    ctx.cuerpo.append(el("div", { class: "form-caja" }, tarjeta, form));
    ctx.pistaFn = () => {
      const c = campos.find((x) => A.norm(form.elements[x.k].value) !== A.norm(ex.persona[x.k]));
      if (c) { form.elements[c.k].focus(); A.Sol.decir("En " + c.t + " escribe: " + ex.persona[c.k] + ".", "point"); }
    };
  };

  /* ---- MARCAR un número en el teléfono (práctica) ---- */
  A.TIPOS.marcar = function (ex, ctx) {
    let num = "";
    const vis = el("div", { class: "tel-monto", "aria-live": "polite" }, " ");
    const pintar = () => { vis.textContent = num || " "; };
    ctx.cuerpo.append(el("p", { class: "aviso-practica" }, "Esto es una práctica. No se llama a nadie de verdad."),
      el("div", { class: "telefono" }, el("div", { class: "tel-barra" }, "📞 Teléfono · práctica"),
        el("div", { class: "tel-pant" }, vis,
          A.tecladoNum((k) => { if (k === "⌫") num = num.slice(0, -1); else if (num.length < 12) num += k; pintar(); }),
          btn("📞 Llamar", () => {
            if (ctx.resuelto) return;
            if (num === ex.numero) ctx.correcto(ex.explica || "Marcaste el " + ex.numero.split("").join(" ") + ".");
            else if (!num) ctx.intento("Primero marca el número.");
            else { ctx.intento("Ese número no es. Borra y marca otra vez."); }
          }, "btn llamar"))));
    ctx.pistaFn = (k) => A.Sol.decir(k === 1 ? (ex.pista || "Piensa quién te puede ayudar.") : "Marca " + ex.numero.split("").join(" ") + ".", "point");
  };

  /* ---- INSTRUCCIONES: tocar las cosas en el orden que se pide ---- */
  A.TIPOS.instrucciones = function (ex, ctx) {
    let k = 0;
    const grid = el("div", { class: "opciones con-img n" + Math.min(ex.objetos.length, 4) });
    ex.objetos.forEach((o, i) => {
      const b = btn(A.Motor.contenido(o), () => {
        if (ctx.resuelto) return;
        if (i === ex.orden[k]) {
          b.classList.add("bien"); b.disabled = true; delete b.dataset.ok; k++;
          A.$$("button", grid).forEach((x, j) => { if (j === ex.orden[k]) x.dataset.ok = "1"; });
          if (k === ex.orden.length) ctx.correcto("Seguiste la instrucción.");
          else ctx.parcial("¡Bien! Ahora sigue.");
        } else { b.classList.remove("casi"); void b.offsetWidth; b.classList.add("casi"); ctx.intento(k === 0 ? "Escucha otra vez: ¿qué va primero?" : "Escucha otra vez la instrucción."); }
      }, "op", { "aria-label": o.t });
      if (i === ex.orden[0]) b.dataset.ok = "1";
      grid.append(b);
    });
    ctx.cuerpo.append(grid);
  };
})();

/* ---- CUERPO: figura con puntos para explorar o tocar una parte ---- */
(function () {
  "use strict";
  const A = window.A;
  const { el, btn } = A;
  A.PARTES = {
    cabeza: ["Cabeza", 150, 30, "La cabeza protege el cerebro."], ojos: ["Ojos", 135, 55, "Con los ojos vemos."], orejas: ["Orejas", 110, 60, "Con las orejas escuchamos."],
    boca: ["Boca", 150, 80, "Con la boca comemos y hablamos."], pecho: ["Pecho", 150, 145, "En el pecho están el corazón y los pulmones."], barriga: ["Barriga", 150, 200, "En la barriga está el estómago."],
    brazos: ["Brazos", 78, 180, "Con los brazos cargamos cosas."], manos: ["Manos", 55, 265, "Con las manos agarramos y tocamos."], piernas: ["Piernas", 122, 305, "Con las piernas caminamos y corremos."], pies: ["Pies", 118, 450, "Los pies nos sostienen."]
  };
  const FIG = `<svg viewBox="0 0 300 470" class="cuerpo-svg" aria-hidden="true">
    <circle cx="150" cy="57" r="39" fill="#e7b58f" stroke="#9b7257" stroke-width="2"/><path d="M112 53Q112 12 151 15Q190 14 190 54Q172 31 150 34Q128 31 112 53Z" fill="#574338"/>
    <ellipse cx="110" cy="60" rx="7" ry="11" fill="#e0a982"/><ellipse cx="190" cy="60" rx="7" ry="11" fill="#e0a982"/>
    <circle cx="136" cy="56" r="4" fill="#222"/><circle cx="164" cy="56" r="4" fill="#222"/><path d="M138 78 Q150 88 162 78" stroke="#8a3b2b" stroke-width="3" fill="none"/>
    <rect x="133" y="92" width="34" height="22" rx="8" fill="#e7b58f"/><path d="M111 111Q150 95 189 111L207 230L93 230Z" fill="#4d94c7" stroke="#326b96" stroke-width="3"/>
    <path d="M112 121L75 235L54 230L87 116Z" fill="#e7b58f" stroke="#9b7257" stroke-width="2"/><path d="M188 121L225 235L246 230L213 116Z" fill="#e7b58f" stroke="#9b7257" stroke-width="2"/>
    <path d="M54 230L47 276L68 278L76 235ZM246 230L253 276L232 278L224 235Z" fill="#e7b58f"/>
    <path d="M104 229L105 350L139 350L150 235ZM196 229L195 350L161 350L150 235Z" fill="#355f88" stroke="#294c70" stroke-width="3"/>
    <path d="M105 350L101 445L137 445L140 350ZM195 350L199 445L163 445L160 350Z" fill="#e7b58f" stroke="#9b7257" stroke-width="2"/>
    <path d="M100 444Q90 452 95 460H143Q145 450 137 444ZM200 444Q210 452 205 460H157Q155 450 163 444Z" fill="#34485b"/></svg>`;
  A.CUERPO_SVG = FIG;
  A.TIPOS.cuerpo = function (ex, ctx) {
    const vistos = new Set(), partes = ex.partes || Object.keys(A.PARTES);
    const fig = el("div", { class: "cuerpo-fig" });
    fig.innerHTML = FIG;
    const info = el("div", { class: "explora-info", "aria-live": "polite" }, el("p", {}, ex.modo === "explorar" ? "Toca los círculos amarillos." : "Toca la parte del cuerpo."));
    partes.forEach((k) => {
      const [t, x, y, d] = A.PARTES[k];
      const b = btn(ex.modo === "explorar" ? "" : "", () => {
        if (ctx.resuelto) return;
        if (ex.modo === "explorar") {
          vistos.add(k); b.classList.add("visto");
          info.replaceChildren(el("h2", {}, t), el("p", {}, d)); A.voz.hablar(t + ". " + d);
          if (vistos.size === partes.length) ctx.correcto("Conociste las partes del cuerpo.");
          else ctx.parcial("Te faltan " + (partes.length - vistos.size) + ".");
        } else if (k === ex.parte) { b.classList.add("bien"); ctx.correcto(t + ". " + d); }
        else { b.classList.add("casi"); ctx.intento("Esa parte es: " + t.toLowerCase() + "."); }
      }, "punto-cuerpo", { style: `left:${(x / 300) * 100}%;top:${(y / 470) * 100}%`, "aria-label": ex.modo === "explorar" ? t : "Parte del cuerpo " + (partes.indexOf(k) + 1) });
      if (ex.modo !== "explorar" && k === ex.parte) b.dataset.ok = "1";
      fig.append(b);
    });
    ctx.cuerpo.append(el("div", { class: "cuerpo-caja" }, fig, info));
  };
})();
