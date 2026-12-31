(() => {
  const $ = (s) => document.querySelector(s), app = $("#app"), esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const LS = { get(k) {
    try {
      return localStorage.getItem("cn-" + k) || "";
    } catch (e) {
      return "";
    }
  }, set(k, v) {
    try {
      v ? localStorage.setItem("cn-" + k, v) : localStorage.removeItem("cn-" + k);
      return true;
    } catch (e) {
      return false;
    }
  } };
  const VOCES = [["10", "Rayo: r\xE1pida y con energ\xEDa"], ["12", "Intriga: grave, para misterio"], ["11", "Directo: seria y clara"], ["1", "Voz 1, la del v\xEDdeo de las hormigas"]], REDES = [["tiktok", "TikTok"], ["instagram", "Instagram"], ["youtube", "YouTube"]];
  const auto = () => {
    const m = location.hostname.match(/^([\w-]+)\.github\.io$/), p = location.pathname.split("/")[1];
    return m && p ? m[1] + "/" + p : "juanmateuhub/centro-nichos";
  };
  const repo = () => LS.get("repo") || auto(), llave = () => LS.get("llave");
  let D = { nichos: [], ideas: [], videos: [], hechos: [] }, pedidos = [], form = {}, error = "", ocupado = false, ultimo = "", cambiar = false;
  const inicio = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  async function gh(ruta2, o = {}) {
    const r = await fetch("https://api.github.com/repos/" + repo() + ruta2, { method: o.method || "GET", cache: "no-store", headers: Object.assign({ Authorization: "Bearer " + llave(), Accept: o.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json" }, o.body ? { "Content-Type": "application/json" } : {}), body: o.body ? JSON.stringify(o.body) : void 0 });
    if (!r.ok) {
      const e = new Error();
      e.s = r.status;
      throw e;
    }
    return r.status === 204 ? null : r.json();
  }
  const b64 = (t) => {
    let o = "";
    new TextEncoder().encode(t).forEach((c) => {
      o += String.fromCharCode(c);
    });
    return btoa(o);
  }, de64 = (t) => {
    const q = atob(t.replace(/\s/g, "")), a = new Uint8Array(q.length);
    for (let i = 0; i < q.length; i++) a[i] = q.charCodeAt(i);
    return new TextDecoder().decode(a);
  };
  async function editar(f, msg, fn) {
    for (let i = 0; ; i++) {
      const x = await gh("/contents/datos/" + f + "?ref=main"), d = JSON.parse(de64(x.content));
      fn(d);
      try {
        await gh("/contents/datos/" + f, { method: "PUT", body: { message: msg, sha: x.sha, branch: "main", content: b64(JSON.stringify(d, null, 1)) } });
        return;
      } catch (e) {
        if (e.s !== 409 || i > 2) throw e;
      }
    }
  }
  const motivo = (e) => ({ 401: "La llave de GitHub no es v\xE1lida o ha caducado. C\xE1mbiala en Ajustes.", 403: "La llave no tiene permiso. Revisa Ajustes.", 404: "La llave no llega a ese repositorio. Revisa Ajustes.", 409: "Claude estaba guardando a la vez. Prueba otra vez.", 422: "GitHub no ha aceptado el encargo. Prueba otra vez." })[e && e.s] || "No hay conexi\xF3n con GitHub. Prueba otra vez.";
  const leer = async (f) => llave() ? gh("/contents/datos/" + f + "?ref=main", { raw: 1 }) : (await fetch("datos/" + f + "?" + Date.now())).json();
  async function cargar() {
    error = "";
    try {
      const [a, b] = await Promise.all([leer("nichos.json"), leer("videos.json")]);
      D = { nichos: a.nichos || [], ideas: a.ideas || [], videos: b.videos || [], hechos: b.hechos || [] };
      if (llave()) {
        const r = await gh("/releases?per_page=60");
        pedidos = r.map((x) => {
          let p = {};
          try {
            p = JSON.parse(x.body);
          } catch (e) {
          }
          return Object.assign({}, p, { at: x.created_at && x.published_at || x.created_at });
        }).filter((p) => p.tipo && p.id);
      } else pedidos = [];
    } catch (e) {
      error = llave() ? motivo(e) : "No se han podido cargar los datos. Revisa la conexi\xF3n.";
    }
  }
  const hechos = () => new Set(D.hechos), enCurso = (t) => {
    const h = hechos();
    return pedidos.filter((p) => p.tipo === t && !h.has(p.pedido) && Date.now() - Date.parse(p.at) < 864e5);
  };
  const min = (p) => Math.max(0, Math.round((Date.now() - Date.parse(p.at)) / 6e4)), nicho = (i) => D.nichos.find((n) => n.id === i) || { nombre: "", id: i };
  async function pedir(datos) {
    const ped = Date.now().toString(36), b = Object.assign({ pedido: ped }, datos);
    if (!b.id) b.id = (b.titulo || b.tipo).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + ped.slice(-4);
    await gh("/releases", { method: "POST", body: { tag_name: "pedido-" + ped, target_commitish: "main", name: ({ crear: "V\xEDdeo: ", publicar: "Publicar: ", ideas: "Ideas: ", nicho: "Nicho: ", rehacer: "Rehacer: " }[b.tipo] || "") + (b.titulo || b.id), body: JSON.stringify(b), prerelease: true } });
    pedidos.unshift(Object.assign({}, b, { at: (/* @__PURE__ */ new Date()).toISOString() }));
    return b;
  }
  let ta;
  const di = (m) => {
    const a = $("#aviso");
    a.textContent = m;
    a.className = "ver";
    clearTimeout(ta);
    ta = setTimeout(() => {
      a.className = "";
    }, 3800);
  };
  const falta = () => llave() ? "" : '<div class="caja am"><h3>Falta conectar la app</h3><p class="peq">Puedes mirar, pero para crear o cambiar algo hay que conectarla una vez.</p><a class="bot" href="#ajustes">Conectar</a></div>', malo = () => error ? '<div class="caja" role="alert"><p>'.concat(esc(error), '</p><button data-a="recargar">Volver a cargar</button></div>') : "", col = (n) => /^#[0-9a-f]{6}$/i.test(n.color) ? n.color : "#FF8236", cara = (n, c) => n.foto ? '<img class="'.concat(c, '" src="').concat(esc(n.foto), '" alt="">') : '<span class="'.concat(c, ' letra" style="background:').concat(col(n), '" aria-hidden="true">').concat(esc((n.nombre || "?").replace(/[^\wáéíóúñ]/gi, "").charAt(0).toUpperCase()), "</span>"), vozDe = (n) => (VOCES.find((v) => v[0] === String(n.voz)) || VOCES[0])[1].split(":")[0].split(",")[0], apag = () => llave() && !ocupado ? "" : "disabled";
  const ANIM = [["plana", "Dibujo plano y colorido"], ["mundo", "Pueblo 3D con personajes 2D"]], TXT = [["aspecto", "Aspecto de los dibujos"], ["musica", "M\xFAsica y sonido"]], CUENTO = [["inicio", "C\xF3mo empieza", 3], ["estructura", "Qu\xE9 pasa, paso a paso", 6], ["giros", "C\xF3mo son los giros", 4], ["final", "C\xF3mo acaba", 3], ["tono", "Tono", 3], ["gustos", "Qu\xE9 ideas te gustan y cu\xE1les no", 4], ["evitar", "Qu\xE9 no quieres ver nunca", 4]], NARRA = ["Una voz que lo cuenta desde fuera", "El protagonista, en primera persona", "Te lo cuenta a ti: \xABEst\xE1s en\u2026\xBB", "Un vecino o testigo", "Los propios personajes, hablando entre ellos"], RITMO = ["Muy r\xE1pido: algo nuevo cada 2 segundos", "Medio: r\xE1pido, con alguna pausa", "Lento, para crear tensi\xF3n"], NUM = ["Sin giros", "Un giro al final", "Dos giros: a la mitad y al final", "Tres o m\xE1s, uno cada pocos segundos"], GIROS = ["La pista estaba a la vista desde el principio", "El lugar no es lo que parec\xEDa", "El culpable es quien menos esperas", "Quien lo cuenta ment\xEDa", "La soluci\xF3n lo empeora todo", "El castigo se vuelve contra quien mandaba", "El final enlaza con el principio"];
  const PARTES = [["historia", "Historia", "c\xF3mo empieza, qu\xE9 pasa, c\xF3mo acaba y tono", 1], ["animacion", "Animaci\xF3n", "estilo, personajes, colores y escenarios", 1], ["voz", "Voz y m\xFAsica", "", 0], ["ideas", "Ideas", "cambia las pendientes por 6 nuevas", 1], ["identidad", "Nombre, descripci\xF3n y color", "", 0]], CAMPOS = ["nombre", "lema", "color", "foto", "voz", "segundos", "animacion", "base", "historia"].concat(TXT.concat(CUENTO).map((k) => k[0]));
  const rehaciendo = (id) => enCurso("rehacer").find((p) => p.nicho === id && min(p) < 75), avisoR = (n) => rehaciendo(n.id) ? '<div class="caja" role="status"><h3><span class="est run">Rehaci\xE9ndose</span></h3><p class="peq">Claude est\xE1 rehaciendo este nicho. Los v\xEDdeos ya hechos no cambian.</p></div>' : n.aviso ? '<div class="caja" role="alert"><p>'.concat(esc(n.aviso), "</p></div>") : "";
  const cabN = (n, t) => '<p><a href="#nichos">Nichos</a></p><header class="cabn" style="--c:'.concat(col(n), '">').concat(cara(n, "foto"), "<div><h1>").concat(esc(n.nombre), '</h1><p class="peq">').concat(esc(n.lema), "</p></div></header>").concat(t ? '<div class="tabs" role="navigation" aria-label="Apartados del nicho">'.concat([["videos", "V\xEDdeos"], ["ideas", "Ideas"], ["historia", "Historia"], ["ajustes", "Ajustes"]].map((k) => '<a href="#n/'.concat(esc(n.id), "/").concat(k[0], '" ').concat(t === k[0] ? 'aria-current="page"' : "", ">").concat(k[1], "</a>")).join(""), "</div>").concat(avisoR(n)) : "");
  const nuevo = (n) => rehaciendo(n.id) ? "" : '<a class="bot pri ancho" href="#n/'.concat(esc(n.id), '/crear">Nuevo v\xEDdeo</a>');
  const sin = () => "<h1>Nicho</h1>".concat(malo(), '<p>Este nicho no est\xE1 en la lista.</p><a class="bot" href="#nichos">Ver nichos</a>');
  const opV = (id, v) => '<select id="'.concat(id, '" name="voz">').concat(VOCES.map((x) => '<option value="'.concat(x[0], '" ').concat(String(v) === x[0] ? "selected" : "", ">").concat(x[1], "</option>")).join(""), "</select>"), opS = (id, v) => '<select id="'.concat(id, '" name="segundos">').concat([30, 45, 60, 75, 90].map((x) => '<option value="'.concat(x, '" ').concat(String(v || 45) === String(x) ? "selected" : "", ">").concat(x, " segundos</option>")).join(""), "</select>");
  const estado = (v) => {
    const p = enCurso("publicar").find((x) => x.id === v.id), r = v.publicado || {}, k = Object.keys(r);
    return p ? ["run", "Publicando"] : v.estado === "error" ? ["mal", "No ha salido"] : k.some((x) => r[x].estado === "error") ? ["mal", "Falta alguna red"] : k.some((x) => r[x].estado === "programado") ? ["run", "Programado"] : k.length ? ["ok", "Publicado"] : ["", "Listo para publicar"];
  };
  const filaV = (v) => {
    const e = estado(v);
    return '<a class="fila" href="#v/'.concat(esc(v.id), '">').concat(v.estado === "error" ? '<span class="mini"></span>' : '<img class="mini" src="videos/'.concat(esc(v.id), '.jpg" alt="" loading="lazy">'), "<div><h3>").concat(esc(v.titulo), '</h3><span class="peq sua">').concat(v.segundos ? v.segundos + " segundos" : "", '</span><br><span class="est ').concat(e[0], '">').concat(e[1], "</span></div></a>");
  };
  const filaP = (p) => '<div class="fila"><span class="mini" style="background:#FFD23F"></span><div><h3>'.concat(esc(p.titulo || "V\xEDdeo nuevo"), '</h3><span class="peq sua">Encargado hace ').concat(min(p), ' min</span><br><span class="est run">').concat(min(p) > 75 ? "Tarda m\xE1s de lo normal" : "Haci\xE9ndose", "</span>").concat(min(p) > 75 ? '<br><button class="txt" data-a="repetir" data-v="'.concat(esc(p.pedido), '">Volver a encargarlo</button>') : "", "</div></div>");
  const horas = () => {
    const o = [], n = /* @__PURE__ */ new Date();
    for (let d = 0; d < 4; d++) [9, 14, 18, 21].forEach((h) => {
      const x = new Date(n.getFullYear(), n.getMonth(), n.getDate() + d, h);
      if (x - n > 9e5) o.push([x.toISOString(), (d === 0 ? "Hoy" : d === 1 ? "Ma\xF1ana" : x.toLocaleDateString("es-ES", { weekday: "long", day: "numeric" })) + " a las " + h + ":00"]);
    });
    return o;
  };
  const N = {
    videos(n) {
      const c = enCurso("crear").filter((p) => p.nicho === n.id), L = D.videos.filter((v) => v.nicho === n.id);
      return cabN(n, "videos") + malo() + falta() + nuevo(n) + '<div style="margin-top:18px">'.concat(c.map(filaP).join("")).concat(L.map(filaV).join("") || (c.length ? "" : "<p>Este nicho todav\xEDa no tiene v\xEDdeos.</p>"), "</div>");
    },
    ideas(n) {
      const c = enCurso("ideas").some((p) => p.nicho === n.id), L = D.ideas.filter((i) => i.nicho === n.id);
      return cabN(n, "ideas") + malo() + falta() + "<p>".concat(c ? '<span class="est run">Claude est\xE1 pensando ideas nuevas</span>' : '<a class="peq" href="#n/'.concat(esc(n.id), '/historia">\xBFNo te gustan? Cambia c\xF3mo se cuentan las historias</a></p><p><button data-a="masideas" data-v="').concat(esc(n.id), '" ').concat(apag(), ">Pedir ideas nuevas</button>"), "</p>").concat(L.map((i) => '<article class="idea"><h3>'.concat(esc(i.titulo), '</h3><p class="peq">').concat(esc(i.resumen), "</p>").concat(i.debate ? '<p class="peq"><b>Pregunta final: '.concat(esc(i.debate), "</b></p>") : "", '<div class="cab"><button data-a="usar" data-v="').concat(esc(i.id), '">Hacer este v\xEDdeo</button><button class="txt" data-a="quitaridea" data-v="').concat(esc(i.id), '" ').concat(apag(), ">Quitar</button></div></article>")).join("") || "<p>No quedan ideas. Pide nuevas o apunta la tuya.</p>", '\n<h2>Apuntar una idea m\xEDa</h2><form data-f="idea" data-v="').concat(esc(n.id), '"><label for="i-t">T\xEDtulo</label><input id="i-t" name="titulo" required maxlength="120"><label for="i-r">Qu\xE9 pasa en el v\xEDdeo</label><textarea id="i-r" name="resumen" maxlength="1500"></textarea><button style="margin-top:12px" ').concat(apag(), ">Guardar idea</button></form>");
    },
    ajustes(n) {
      if (rehaciendo(n.id)) return cabN(n, "ajustes") + malo() + "<p>Podr\xE1s cambiar los ajustes cuando termine.</p>";
      const an = n.anterior;
      return cabN(n, "ajustes") + malo() + falta() + '<div class="caja"><h3>\xBFNo te convence?</h3><p class="peq">Claude puede darle otra historia, otra animaci\xF3n o ideas nuevas.</p><a class="bot" href="#n/'.concat(esc(n.id), '/rehacer">Rehacer nicho</a>').concat(an ? '<br><button class="txt" data-a="volver" data-v="'.concat(esc(n.id), '" ').concat(apag(), ">Volver a como estaba antes</button>") : "", "</div>") + '<p class="peq">Todos los v\xEDdeos de este nicho seguir\xE1n estos ajustes, para que se parezcan entre s\xED.</p><form data-f="nichoed" data-v="'.concat(esc(n.id), '"><h2>Identidad</h2><label for="e-n">Nombre</label><input id="e-n" name="nombre" value="').concat(esc(n.nombre), '" required maxlength="50"><label for="e-l">Descripci\xF3n corta</label><input id="e-l" name="lema" value="').concat(esc(n.lema), '" maxlength="140"><div class="dos"><div><label for="e-c">Color</label><input id="e-c" name="color" type="color" value="').concat(col(n), '"></div><div><label for="e-f">Foto</label><input id="e-f" name="foto" type="file" accept="image/*"></div></div>\n<h2>Voz y animaci\xF3n</h2><label for="e-v">Voz</label>').concat(opV("e-v", n.voz), '<label for="e-a">Estilo de animaci\xF3n</label><select id="e-a" name="animacion">').concat(ANIM.map((a) => '<option value="'.concat(a[0], '" ').concat(n.animacion === a[0] ? "selected" : "", ">").concat(a[1], "</option>")).join(""), '</select><label for="e-s">Duraci\xF3n habitual</label>').concat(opS("e-s", n.segundos), "\n<h2>Estilo</h2>").concat(TXT.map((k) => '<label for="e-'.concat(k[0], '">').concat(k[1], '</label><textarea id="e-').concat(k[0], '" name="').concat(k[0], '" rows="3" maxlength="1500">').concat(esc(n[k[0]]), "</textarea>")).join(""), '\n<h2>Cuentas</h2><p class="peq">Solo el nombre de usuario. Nunca escribas aqu\xED contrase\xF1as.</p>').concat(REDES.map((k) => '<label for="c-'.concat(k[0], '">').concat(k[1], '</label><input id="c-').concat(k[0], '" name="c-').concat(k[0], '" value="').concat(esc((n.cuentas || {})[k[0]]), '" placeholder="@usuario" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60">')).join(""), '\n<button class="pri ancho" style="margin-top:22px" ').concat(apag(), ">").concat(ocupado ? "Guardando\u2026" : "Guardar ajustes", "</button></form>").concat(D.videos.some((v) => v.nicho === n.id) ? "" : '<p style="margin-top:14px"><button class="txt" data-a="borrarnicho" data-v="'.concat(esc(n.id), '" ').concat(apag(), ">Borrar este nicho</button></p>"));
    },
    historia(n) {
      if (rehaciendo(n.id)) return cabN(n, "historia") + malo() + "<p>Podr\xE1s cambiar la historia cuando termine.</p>";
      const h = n.historia || {}, c = enCurso("ideas").some((p) => p.nicho === n.id), sel = (k, t, L) => '<label for="h-'.concat(k, '">').concat(t, '</label><select id="h-').concat(k, '" name="').concat(k, '"><option value="">Seg\xFAn el texto de abajo</option>').concat(L.map((x) => "<option ".concat(h[k] === x ? "selected" : "", ">").concat(x, "</option>")).join(""), "</select>"), area = (k) => '<label for="h-'.concat(k[0], '">').concat(k[1], '</label><textarea id="h-').concat(k[0], '" name="').concat(k[0], '" rows="').concat(k[2], '" maxlength="2500">').concat(esc(n[k[0]]), "</textarea>"), q = (k) => area(CUENTO.find((x) => x[0] === k));
      return cabN(n, "historia") + malo() + falta() + '<p class="peq">Las ideas y los v\xEDdeos nuevos de este nicho se contar\xE1n as\xED.</p><form data-f="historia" data-v="'.concat(esc(n.id), '"><h2>C\xF3mo se cuenta</h2>').concat(sel("narrador", "Qui\xE9n lo cuenta", NARRA)).concat(sel("ritmo", "Ritmo", RITMO)).concat(q("tono"), "<h2>La historia</h2>").concat(q("inicio")).concat(q("estructura")).concat(q("final"), "<h2>Los giros</h2>").concat(sel("numero", "Cu\xE1ntos", NUM), "<fieldset><legend>Tipos que te gustan</legend>").concat(GIROS.map((x, i) => '<label class="chk"><input type="checkbox" name="g-'.concat(i, '" ').concat((h.tipos || []).indexOf(x) >= 0 ? "checked" : "", "><span>").concat(x, "</span></label>")).join(""), "</fieldset>").concat(q("giros"), "<h2>Las ideas</h2>").concat(q("gustos")).concat(q("evitar"), '\n<button class="pri ancho" style="margin-top:22px" name="con" value="ideas" ').concat(c ? "disabled" : apag(), ">").concat(ocupado ? "Guardando\u2026" : c ? "Claude est\xE1 pensando ideas" : "Guardar y cambiar las ideas", '</button><p class="peq sua">Claude cambia las ideas pendientes por 6 nuevas. Las que hayas apuntado t\xFA se quedan.</p><button class="ancho" ').concat(apag(), ">Solo guardar</button></form>");
    },
    rehacer(n) {
      if (rehaciendo(n.id)) return cabN(n, "ajustes");
      return '<p><a href="#n/'.concat(esc(n.id), '/ajustes">').concat(esc(n.nombre), "</a></p><h1>Rehacer nicho</h1>").concat(malo()).concat(falta(), '<form data-f="rehacer" data-v="').concat(esc(n.id), '"><fieldset><legend>\xBFQu\xE9 cambiamos?</legend>').concat(PARTES.map((k) => '<label class="chk"><input type="checkbox" name="p-'.concat(k[0], '" ').concat(k[3] ? "checked" : "", "><span>").concat(k[1]).concat(k[2] ? '<br><span class="peq sua">'.concat(k[2], "</span>") : "", "</span></label>")).join(""), '</fieldset><label for="r-t">\xBFC\xF3mo lo quieres?</label><textarea id="r-t" name="tema" rows="5" maxlength="1500" aria-describedby="r-a"></textarea><p class="peq sua" id="r-a">Si lo dejas vac\xEDo, Claude propone un enfoque distinto.</p><p class="peq">Los v\xEDdeos ya hechos no cambian, y podr\xE1s volver a la versi\xF3n de ahora.</p><button class="pri ancho" style="margin-top:14px" ').concat(apag(), ">").concat(ocupado ? "Encargando\u2026" : "Rehacer nicho", "</button></form>");
    },
    crear(n) {
      const L = D.ideas.filter((i) => i.nicho === n.id), propia = form.modo === "propia" || !L.length;
      return '<p><a href="#n/'.concat(esc(n.id), '/videos">').concat(esc(n.nombre), "</a></p><h1>Nuevo v\xEDdeo</h1>").concat(malo()).concat(falta(), '<form data-f="crear" data-v="').concat(esc(n.id), '">').concat(L.length ? '<div class="tabs" role="group" aria-label="De d\xF3nde sale la idea"><button type="button" data-a="modo" data-v="lista" aria-pressed="'.concat(!propia, '">Elegir una idea</button><button type="button" data-a="modo" data-v="propia" aria-pressed="').concat(propia, '">La m\xEDa propia</button></div>') : "", "\n").concat(propia ? '<label for="f-tema">\xBFQu\xE9 pasa en el v\xEDdeo?</label><textarea id="f-tema" name="tema" rows="5" required maxlength="1500">'.concat(esc(form.tema), "</textarea>") : '<fieldset><legend class="oculto">Ideas</legend>'.concat(L.map((i) => '<label class="opc"><input type="radio" name="idea" value="'.concat(esc(i.id), '" required ').concat(form.idea === i.id ? "checked" : "", "><span><b>").concat(esc(i.titulo), '</b><span class="peq">').concat(esc(i.resumen), "</span></span></label>")).join(""), "</fieldset>"), "\n<details ").concat(form.abierto ? "open" : "", '><summary>Cambiar algo solo en este v\xEDdeo</summary><label for="f-ind">Indicaciones</label><textarea id="f-ind" name="indicaciones" maxlength="1500">').concat(esc(form.indicaciones), '</textarea><label for="f-voz">Voz</label>').concat(opV("f-voz", form.voz || n.voz), '<label for="f-seg">Duraci\xF3n</label>').concat(opS("f-seg", form.segundos || n.segundos), '</details>\n<div class="fijo"><button class="pri ancho" ').concat(apag(), ">").concat(ocupado ? "Encargando\u2026" : "Crear v\xEDdeo", '</button><p class="peq sua">Voz ').concat(esc(vozDe({ voz: form.voz || n.voz })), " \xB7 ").concat(esc(form.segundos || n.segundos || 45), " segundos \xB7 ").concat(esc((ANIM.find((a) => a[0] === n.animacion) || ANIM[0])[1].toLowerCase()), "</p></div></form>");
    }
  };
  const V = {
    nichos() {
      return "<h1>Mis nichos</h1>".concat(malo()).concat(falta()).concat(D.nichos.map((n) => {
        const v = D.videos.filter((x) => x.nicho === n.id), c = enCurso("crear").filter((x) => x.nicho === n.id).length, l = v.filter((x) => estado(x)[1] === "Listo para publicar").length;
        return '<a class="tarj" href="#n/'.concat(esc(n.id), '/videos" style="--c:').concat(col(n), '">').concat(cara(n, "foto"), "<div><h3>").concat(esc(n.nombre), '</h3><p class="peq">').concat(esc(n.lema), '</p><span class="peq"><b>').concat(v.length, " ").concat(v.length === 1 ? "v\xEDdeo" : "v\xEDdeos", "</b> \xB7 ").concat(D.ideas.filter((x) => x.nicho === n.id).length, " ideas</span>").concat(c || l ? "<br>".concat(c ? '<span class="est run">'.concat(c, " haci\xE9ndose</span> ") : "").concat(l ? '<span class="est">'.concat(l, " por publicar</span>") : "") : "", "</div></a>");
      }).join("")).concat(enCurso("nicho").map((p) => '<div class="tarj"><div><h3>'.concat(esc(p.titulo), '</h3><span class="est run">Claude est\xE1 preparando el nicho</span></div></div>')).join(""), '\n<h2>Nicho nuevo</h2><form data-f="nicho"><label for="n-t">\xBFDe qu\xE9 ir\xEDa?</label><textarea id="n-t" name="tema" required maxlength="1500" placeholder="Tema, estilo y alguna cuenta que te guste"></textarea><button style="margin-top:12px" ').concat(apag(), ">Crear nicho</button></form>");
    },
    n(id, t) {
      const n = D.nichos.find((x) => x.id === id);
      return n ? (N[t] || N.videos)(n) : sin();
    },
    ajustes() {
      const c = llave(), bien = c && !error && !cambiar;
      return "<h1>Ajustes de la app</h1>".concat(malo()).concat(bien ? '<div class="caja" style="background:#B4E04E"><h3>Conectada</h3><p class="peq">La llave est\xE1 guardada aqu\xED. No tienes que hacer nada m\xE1s.</p>'.concat(inicio ? "" : '<p class="peq">\xBFVas a usar la app desde el icono de inicio? El iPhone guarda sus datos aparte: copia la llave, abre la app desde el icono y p\xE9gala en Ajustes.</p><p><button data-a="copiallave">Copiar la llave</button></p>', '<button class="txt" data-a="cambiar">Cambiar la llave</button></div>') : '<div class="caja"><h3>Conectar la app</h3>'.concat(inicio ? '<p class="peq">\xBFYa la conectaste en Safari? \xC1brela all\xED, entra en Ajustes, pulsa \xABCopiar la llave\xBB y p\xE9gala abajo. No hace falta crear otra.</p>' : '<p class="peq">Si vas a usarla desde el icono de inicio, con\xE9ctala all\xED: el iPhone guarda sus datos aparte.</p>', '<p class="peq">La llave se guarda solo en este m\xF3vil y \xFAnicamente sirve para este repositorio.</p><ol class="peq"><li>Abre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub: llave nueva</a>.</li><li>Nombre: <code>centro-nichos</code>. Caducidad: la que prefieras.</li><li>En \xABRepository access\xBB elige \xABOnly select repositories\xBB y marca <code>').concat(esc(repo().split("/")[1]), '</code>.</li><li>En \xABPermissions\xBB a\xF1ade \xABContents\xBB con \xABRead and write\xBB.</li><li>Genera la llave, c\xF3piala y p\xE9gala aqu\xED.</li></ol>\n<form data-f="llave"><label for="a-l">Llave de GitHub</label><input id="a-l" name="llave" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" ').concat(c ? 'placeholder="Guardada"' : "required", '><label for="a-r">Repositorio</label><input id="a-r" name="repo" value="').concat(esc(repo()), '" autocapitalize="off" spellcheck="false" required><button class="pri ancho" style="margin-top:14px" ').concat(ocupado ? "disabled" : "", ">").concat(ocupado ? "Comprobando\u2026" : "Guardar y comprobar", "</button></form>").concat(c ? '<button class="txt" data-a="olvidar">Quitar la llave de este m\xF3vil</button>' : "", "</div>"), '\n<h2>Publicar solo</h2><p class="peq">Para que Claude publique, conecta tus redes en Buffer y Buffer en los conectores de tu cuenta de Claude. Despu\xE9s marca esta casilla.</p><label class="chk"><input type="checkbox" data-c="buffer" ').concat(LS.get("buffer") ? "checked" : "", '>Ya he conectado Buffer</label>\n<h2>Ponerla en la pantalla de inicio</h2><p class="peq">En Safari, pulsa Compartir y despu\xE9s \xABA\xF1adir a pantalla de inicio\xBB. Despu\xE9s abre la app desde el icono y con\xE9ctala all\xED.</p>');
    },
    v(id) {
      const v = D.videos.find((x) => x.id === id);
      if (!v) return "<h1>V\xEDdeo</h1>".concat(malo(), '<p>Este v\xEDdeo no est\xE1 en la lista.</p><a class="bot" href="#nichos">Ver nichos</a>');
      const e = estado(v), u = "videos/" + encodeURIComponent(v.id), r = v.publicado || {}, b = LS.get("buffer") && llave(), h = (k) => r[k] && r[k].estado !== "error";
      return '<p><a href="#n/'.concat(esc(v.nicho), '/videos">').concat(esc(nicho(v.nicho).nombre), "</a></p><h1>").concat(esc(v.titulo), "</h1>").concat(malo()).concat(v.estado === "error" ? '<div class="caja"><p>'.concat(esc(v.motivo || "No se ha podido hacer."), '</p><button data-a="rehacer" data-v="').concat(esc(v.id), '">Encargarlo otra vez</button></div>') : '<video src="'.concat(u, '.mp4" poster="').concat(u, '.jpg" controls playsinline preload="none"></video><div class="dos"><a class="bot pri" href="').concat(u, '.mp4" download="').concat(esc(v.id), '.mp4">Descargar</a><button data-a="rehacer" data-v="').concat(esc(v.id), '">Hacer otra versi\xF3n</button></div>'), '\n <p><span class="est ').concat(e[0], '">').concat(e[1], "</span></p>").concat(REDES.filter((k) => r[k[0]]).map((k) => {
        const x = r[k[0]];
        return '<p class="peq">'.concat(k[1], ": ").concat(x.estado === "programado" ? "programado" : x.estado === "ok" ? /^https:\/\//.test(x.url || "") ? '<a href="'.concat(esc(x.url), '" target="_blank" rel="noopener">publicado</a>') : "publicado" : esc(x.motivo || "no ha salido"), "</p>");
      }).join(""), "\n ").concat(v.estado === "error" ? "" : '<h2>Textos</h2><form data-f="publicar" data-v="'.concat(esc(v.id), '">').concat(REDES.map((k) => '<div class="cab"><label for="t-'.concat(k[0], '">').concat(k[1], '</label><button type="button" class="txt" data-a="copiar" data-v="t-').concat(k[0], '">Copiar</button></div><textarea id="t-').concat(k[0], '" name="').concat(k[0], '" rows="4">').concat(esc((v.textos || {})[k[0]]), "</textarea>")).join(""), '<div class="cab"><label for="t-fijado">Comentario fijado</label><button type="button" class="txt" data-a="copiar" data-v="t-fijado">Copiar</button></div><textarea id="t-fijado" rows="2">').concat(esc(v.fijado), "</textarea>\n ").concat(b ? '<h2>Publicar</h2><p class="peq">Se publicar\xE1 en p\xFAblico, con los textos de arriba, en las redes que marques.</p>'.concat(REDES.map((k) => '<label class="chk"><input type="checkbox" name="r-'.concat(k[0], '" ').concat(h(k[0]) ? "disabled" : r.manual ? "" : "checked", ">").concat(k[1]).concat(h(k[0]) ? " (ya publicado)" : "", "</label>")).join(""), '<label for="t-cuando">\xBFCu\xE1ndo?</label><select id="t-cuando" name="cuando"><option value="">Ahora</option>').concat(horas().map((x) => '<option value="'.concat(x[0], '">').concat(x[1], "</option>")).join(""), '</select><button class="pri ancho" style="margin-top:14px" ').concat(ocupado || e[1] === "Publicando" ? "disabled" : "", ">").concat(e[1] === "Publicando" ? "Publicando\u2026" : "Publicar", "</button>") : "", "</form>"), "\n ").concat(llave() ? '<h2>Gestionar</h2><div class="dos"><button data-a="marcar" data-v="'.concat(esc(v.id), '" ').concat(ocupado ? "disabled" : "", ">").concat(r.manual ? "Quitar marca de publicado" : "Marcar publicado", '</button><button data-a="borrar" data-v="').concat(esc(v.id), '" ').concat(ocupado ? "disabled" : "", ">Borrar v\xEDdeo</button></div>") : "", "\n ").concat(v.guion ? '<h2>Guion</h2><p class="guion peq">'.concat(esc(v.guion), "</p>") : "").concat((v.fuentes || []).length ? "<h2>Fuentes</h2>".concat(v.fuentes.map((f) => '<p class="peq">'.concat(esc(f.claim || f.dato), " ").concat(/^https:\/\//.test(f.url) ? '<a href="'.concat(esc(f.url), '" target="_blank" rel="noopener">Ver fuente</a>') : "", "</p>")).join("")) : "");
    }
  };
  const ruta = () => {
    const h = decodeURIComponent(location.hash.slice(1)).split("/");
    return V[h[0]] ? h : ["nichos"];
  };
  function pintar() {
    const h = ruta();
    app.innerHTML = V[h[0]](h[1], h[2]);
    $("#nav").innerHTML = [["nichos", "Nichos"], ["ajustes", "Ajustes de la app"]].map((k) => '<a href="#'.concat(k[0], '" ').concat(h[0] === k[0] || h[0] !== "ajustes" && k[0] === "nichos" ? 'aria-current="page"' : "", ">").concat(k[1], "</a>")).join("");
  }
  const leeForm = () => {
    const f = $("form[data-f=crear]");
    if (!f) return;
    ["tema", "indicaciones", "voz", "segundos"].forEach((k) => {
      if (f.elements[k]) form[k] = f.elements[k].value;
    });
    const r = f.querySelector("[name=idea]:checked");
    if (r) form.idea = r.value;
    form.abierto = f.querySelector("details").open;
  };
  async function con(fn) {
    if (ocupado) return;
    ocupado = true;
    pintar();
    try {
      await fn();
    } catch (e) {
      di(motivo(e));
    }
    ocupado = false;
    pintar();
  }
  const versionDe = (v, x) => pedir(Object.assign({ tipo: "crear", nicho: v.nicho, titulo: v.titulo, voz: v.voz || "10", segundos: v.segundos || 45 }, x));
  const A = {
    recargar: async () => {
      di("Actualizando\u2026");
      await cargar();
      pintar();
      if (!error) di("Actualizado.");
    },
    modo(v) {
      leeForm();
      form.modo = v;
      pintar();
    },
    usar(v) {
      const i = D.ideas.find((x) => x.id === v);
      form = { idea: v, modo: "lista", de: i.nicho };
      location.hash = "n/" + i.nicho + "/crear";
    },
    quitaridea(v) {
      if (!confirm("\xBFQuitar esta idea?")) return;
      con(async () => {
        await editar("nichos.json", "Quitar idea", (d) => {
          d.ideas = d.ideas.filter((x) => x.id !== v);
        });
        await cargar();
        di("Idea quitada.");
      });
    },
    borrarnicho(v) {
      if (!confirm("\xBFBorrar este nicho y sus ideas?")) return;
      con(async () => {
        await editar("nichos.json", "Borrar nicho", (d) => {
          d.nichos = d.nichos.filter((x) => x.id !== v);
          d.ideas = d.ideas.filter((x) => x.nicho !== v);
        });
        await cargar();
        location.hash = "nichos";
        di("Nicho borrado.");
      });
    },
    volver(v) {
      if (!confirm("\xBFVolver a la versi\xF3n anterior? Se cambiar\xE1n los ajustes y las ideas de ahora por los de antes.")) return;
      con(async () => {
        await editar("nichos.json", "Volver a la versi\xF3n anterior de " + nicho(v).nombre, (d) => {
          const n = d.nichos.find((x) => x.id === v), a = n && n.anterior;
          if (!a) return;
          const sinEstrenar = n.base === "nuevo";
          CAMPOS.forEach((k) => {
            if (a.datos[k] == null) delete n[k];
            else n[k] = a.datos[k];
          });
          if (a.partes.indexOf("animacion") >= 0 && !sinEstrenar) n.base = "anterior";
          if (a.partes.indexOf("ideas") >= 0) {
            const h = D.videos.map((x) => x.titulo);
            d.ideas = a.ideas.filter((i) => h.indexOf(i.titulo) < 0).concat(d.ideas.filter((i) => i.nicho !== v));
          }
          delete n.anterior;
          delete n.aviso;
        });
        await cargar();
        di("Listo. El nicho vuelve a estar como antes.");
      });
    },
    masideas: (v) => con(async () => {
      await pedir({ tipo: "ideas", nicho: v, titulo: nicho(v).nombre });
      di("Hecho. Las ideas aparecer\xE1n aqu\xED.");
    }),
    repetir: (v) => con(async () => {
      const p = pedidos.find((x) => x.pedido === v), q = Object.assign({}, p);
      delete q.pedido;
      delete q.at;
      await pedir(q);
      pedidos = pedidos.filter((x) => x.pedido !== v);
      di("Encargado otra vez.");
    }),
    rehacer(v) {
      const x = D.videos.find((y) => y.id === v), t = prompt("\xBFQu\xE9 cambiar\xEDas?");
      if (t === null) return;
      con(async () => {
        await versionDe(x, { indicaciones: t, version_de: x.id });
        di("Encargado.");
        location.hash = "n/" + x.nicho + "/videos";
      });
    },
    copiar(v) {
      const t = document.getElementById(v);
      t.focus();
      t.setSelectionRange(0, 99999);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
      }
      t.blur();
      di(ok ? "Copiado." : "No se ha podido copiar. Mant\xE9n pulsado el texto.");
    },
    marcar: (v) => con(async () => {
      await editar("videos.json", "Marca de publicado", (d) => {
        const x = d.videos.find((y) => y.id === v);
        if (x) {
          x.publicado = x.publicado || {};
          if (x.publicado.manual) delete x.publicado.manual;
          else x.publicado.manual = { estado: "ok" };
        }
      });
      await cargar();
      di("Guardado.");
    }),
    borrar(v) {
      if (!confirm("\xBFBorrar este v\xEDdeo de la app? No se quita de las redes.")) return;
      con(async () => {
        await editar("videos.json", "Borrar " + v, (d) => {
          d.videos = d.videos.filter((y) => y.id !== v);
        });
        for (const x of ["mp4", "jpg"]) try {
          const p = "/contents/videos/" + encodeURIComponent(v) + "." + x, q = await gh(p + "?ref=main");
          await gh(p, { method: "DELETE", body: { message: "Borrar " + v, sha: q.sha, branch: "main" } });
        } catch (e) {
        }
        const nn = nicho((D.videos.find((y) => y.id === v) || {}).nicho).id;
        await cargar();
        location.hash = "n/" + nn + "/videos";
        di("Borrado.");
      });
    },
    cambiar() {
      cambiar = true;
      pintar();
    },
    copiallave() {
      const t = document.createElement("textarea");
      t.value = llave();
      t.style.cssText = "position:fixed;top:0;opacity:0";
      document.body.appendChild(t);
      t.focus();
      t.setSelectionRange(0, 99999);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
      }
      t.remove();
      di(ok ? "Copiada. P\xE9gala en la app del icono." : "No se ha podido copiar.");
    },
    olvidar() {
      cambiar = false;
      LS.set("llave", "");
      pedidos = [];
      di("Llave quitada.");
      cargar().then(pintar);
    }
  };
  const reducir = (f) => new Promise((ok, no) => {
    const u = URL.createObjectURL(f), m = new Image();
    m.onload = () => {
      const c = document.createElement("canvas"), l = Math.min(m.width, m.height);
      c.width = c.height = 240;
      c.getContext("2d").drawImage(m, (m.width - l) / 2, (m.height - l) / 2, l, l, 0, 0, 240, 240);
      URL.revokeObjectURL(u);
      ok(c.toDataURL("image/jpeg", 0.86).split(",")[1]);
    };
    m.onerror = () => no(new Error());
    m.src = u;
  });
  const F = {
    nichoed: (f) => {
      const id = f.dataset.v, g = (k) => f.elements[k].value.trim(), x = { color: g("color"), voz: g("voz"), segundos: +g("segundos"), animacion: g("animacion"), nombre: g("nombre"), lema: g("lema"), cuentas: {} }, foto = f.elements.foto.files[0];
      TXT.forEach((k) => {
        x[k[0]] = g(k[0]);
      });
      REDES.forEach((k) => {
        x.cuentas[k[0]] = g("c-" + k[0]);
      });
      Object.assign(nicho(id), x);
      con(async () => {
        if (foto) {
          let b;
          try {
            b = await reducir(foto);
          } catch (e) {
            return di("Esa foto no se puede abrir. Prueba con otra.");
          }
          const n = "n-" + id + "-" + Date.now().toString(36) + ".jpg";
          await gh("/contents/" + n, { method: "PUT", body: { message: "Foto de nicho", branch: "main", content: b } });
          x.foto = n;
        }
        await editar("nichos.json", "Ajustes de " + x.nombre, (d) => {
          const n = d.nichos.find((y) => y.id === id);
          if (n) Object.assign(n, x);
        });
        await cargar();
        di(foto ? "Guardado. La foto tarda un par de minutos en verse." : "Ajustes guardados.");
      });
    },
    historia: (f, b) => {
      const id = f.dataset.v, g = (k) => f.elements[k].value.trim(), x = { historia: { narrador: g("narrador"), ritmo: g("ritmo"), numero: g("numero"), tipos: GIROS.filter((t, i) => f.elements["g-" + i].checked) } }, otras = !!b && b.value === "ideas";
      CUENTO.forEach((k) => {
        x[k[0]] = g(k[0]);
      });
      const antes = JSON.parse(JSON.stringify(nicho(id)));
      Object.assign(nicho(id), x);
      con(async () => {
        await editar("nichos.json", "Historia de " + antes.nombre, (d) => {
          const n = d.nichos.find((y) => y.id === id);
          if (!n) return;
          if (otras) {
            const a = {};
            CAMPOS.forEach((k) => {
              if (n[k] != null) a[k] = n[k];
            });
            n.anterior = { fecha: (/* @__PURE__ */ new Date()).toISOString(), partes: ["historia", "ideas"], datos: a, ideas: d.ideas.filter((i) => i.nicho === id) };
          }
          Object.assign(n, x);
        });
        if (otras) await pedir({ tipo: "ideas", nicho: id, titulo: antes.nombre, sustituir: true });
        await cargar();
        if (otras) {
          location.hash = "n/" + id + "/ideas";
          di("Guardado. Las ideas nuevas aparecer\xE1n aqu\xED.");
        } else di("Historia guardada.");
      });
    },
    idea: (f) => {
      const n = f.dataset.v, t = f.elements.titulo.value.trim(), x = f.elements.resumen.value.trim();
      con(async () => {
        await editar("nichos.json", "Idea nueva", (d) => {
          d.ideas.unshift({ id: "m" + Date.now().toString(36), nicho: n, titulo: t, resumen: x, debate: "" });
        });
        await cargar();
        di("Idea guardada.");
      });
    },
    crear: (f) => {
      leeForm();
      const n = nicho(f.dataset.v), d = Object.assign({}, form), i = f.elements.tema ? null : D.ideas.find((x) => x.id === d.idea);
      if (!i && !(d.tema || "").trim()) return di("Elige una idea o escribe la tuya.");
      con(async () => {
        await pedir({ tipo: "crear", nicho: n.id, idea: i ? i.id : "", titulo: i ? i.titulo : d.tema.trim().split("\n")[0].slice(0, 110), tema: i ? [i.titulo, i.resumen, i.debate].filter(Boolean).join("\n") : d.tema, indicaciones: d.indicaciones || "", voz: String(d.voz || n.voz || "10"), segundos: +(d.segundos || n.segundos || 45), animacion: n.animacion || "plana" });
        form = {};
        location.hash = "n/" + n.id + "/videos";
        di("Encargado. Claude ya se pone con \xE9l.");
      });
    },
    nicho: (f) => {
      const t = f.elements.tema.value.trim();
      con(async () => {
        await pedir({ tipo: "nicho", titulo: t.slice(0, 60), tema: t });
        di("Encargado. El nicho aparecer\xE1 aqu\xED.");
      });
    },
    rehacer: (f) => {
      const id = f.dataset.v, t = f.elements.tema.value.trim(), ps = PARTES.map((k) => k[0]).filter((k) => f.elements["p-" + k].checked);
      if (!ps.length) return di("Marca al menos una cosa que cambiar.");
      con(async () => {
        await editar("nichos.json", "Guardar la versi\xF3n anterior de " + nicho(id).nombre, (d) => {
          const n = d.nichos.find((x) => x.id === id), a = {};
          CAMPOS.forEach((k) => {
            if (n[k] != null) a[k] = n[k];
          });
          n.anterior = { fecha: (/* @__PURE__ */ new Date()).toISOString(), partes: ps, datos: a, ideas: d.ideas.filter((i) => i.nicho === id) };
          delete n.aviso;
        });
        await pedir({ tipo: "rehacer", nicho: id, titulo: nicho(id).nombre, partes: ps, tema: t });
        await cargar();
        location.hash = "n/" + id + "/videos";
        di("Encargado. Claude ya est\xE1 rehaciendo el nicho.");
      });
    },
    llave: (f) => {
      const k = f.elements.llave.value.trim(), r = f.elements.repo.value.trim();
      if (!/^[\w.-]+\/[\w.-]+$/.test(r)) return di("Escribe el repositorio como usuario/nombre.");
      con(async () => {
        if (k && !LS.set("llave", k)) return di("Este navegador no deja guardar la llave. Sal del modo privado.");
        LS.set("repo", r);
        await cargar();
        if (!error) {
          cambiar = false;
          di("Conectada.");
          location.hash = "nichos";
        }
      });
    },
    publicar: (f) => {
      const v = D.videos.find((x) => x.id === f.dataset.v), t = {};
      REDES.forEach((k) => {
        const c = f.elements["r-" + k[0]];
        if (c && c.checked && !c.disabled) t[k[0]] = f.elements[k[0]].value;
      });
      const l = REDES.filter((k) => t[k[0]] != null);
      if (!l.length) return di("Marca al menos una red.");
      const q = f.elements.cuando, cu = q.value, cuentas = nicho(v.nicho).cuentas || {};
      if (!confirm("Publicar \xAB".concat(v.titulo, "\xBB en ").concat(l.map((k) => k[1] + (cuentas[k[0]] ? " (" + cuentas[k[0]] + ")" : "")).join(", "), ": ").concat(cu ? q.options[q.selectedIndex].text.toLowerCase() : "ahora", "."))) return;
      con(async () => {
        await pedir({ tipo: "publicar", id: v.id, titulo: v.titulo, textos: t, cuando: cu });
        di("En marcha.");
      });
    }
  };
  let pulsado = null;
  document.addEventListener("click", (e) => {
    pulsado = e.target.closest("button");
    const b = e.target.closest("[data-a]");
    if (b) A[b.dataset.a](b.dataset.v);
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    F[e.target.dataset.f](e.target, e.submitter || pulsado);
  });
  document.addEventListener("change", (e) => {
    if (e.target.dataset.c === "buffer") LS.set("buffer", e.target.checked ? "1" : "");
  });
  addEventListener("hashchange", () => {
    const h = ruta();
    if (h[2] !== "crear") form = {};
    else if (form.de && form.de !== h[1]) form = {};
    pintar();
    scrollTo(0, 0);
  });
  const quieto = () => !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") && ["nichos", "n"].indexOf(ruta()[0]) >= 0 && !$("form[data-f=crear],form[data-f=nichoed],form[data-f=rehacer],form[data-f=historia]");
  setInterval(async () => {
    if (document.hidden || !llave() || ocupado || !quieto()) return;
    await cargar();
    if (quieto()) {
      const s = JSON.stringify([D, pedidos.length, error, Math.floor(Date.now() / 6e4)]);
      if (s !== ultimo) {
        ultimo = s;
        const y = scrollY;
        pintar();
        scrollTo(0, y);
      }
    }
  }, 3e4);
  document.addEventListener("visibilitychange", async () => {
    if (!document.hidden && quieto()) {
      await cargar();
      pintar();
    }
  });
  cargar().then(pintar);
})();
