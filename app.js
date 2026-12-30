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
  let D = { nichos: [], ideas: [], videos: [], hechos: [] }, pedidos = [], sel = "", form = {}, error = "", ocupado = false, ultimo = "", cambiar = false;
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
    await gh("/releases", { method: "POST", body: { tag_name: "pedido-" + ped, target_commitish: "main", name: ({ crear: "V\xEDdeo: ", publicar: "Publicar: ", ideas: "Ideas: ", nicho: "Nicho: " }[b.tipo] || "") + (b.titulo || b.id), body: JSON.stringify(b), prerelease: true } });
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
  const falta = () => llave() ? "" : '<div class="caja am"><h3>Falta conectar la app</h3><p class="peq">Puedes mirar los v\xEDdeos, pero para encargar uno nuevo hay que conectarla una vez.</p><a class="bot" href="#ajustes">Conectar</a></div>', malo = () => error ? '<div class="caja" role="alert"><p>'.concat(esc(error), '</p><button data-a="recargar">Volver a cargar</button></div>') : "";
  const fnichos = () => '<div class="nichos">'.concat(D.nichos.map((n) => '<button class="nicho" data-a="nicho" data-v="'.concat(esc(n.id), '" aria-pressed="').concat(n.id === sel, '" style="--c:').concat(/^#\w{6}$/.test(n.color) ? n.color : "#FF8236", '">').concat(n.foto ? '<img src="'.concat(esc(n.foto), '" alt="">') : "").concat(esc(n.nombre), "</button>")).join(""), "</div>");
  const estado = (v) => {
    const p = enCurso("publicar").find((x) => x.id === v.id), r = v.publicado || {}, k = Object.keys(r);
    return p ? ["run", "Publicando"] : v.estado === "error" ? ["mal", "No ha salido"] : k.some((x) => r[x].estado === "error") ? ["mal", "Falta alguna red"] : k.some((x) => r[x].estado === "programado") ? ["run", "Programado"] : k.length ? ["ok", "Publicado"] : ["", "Listo para publicar"];
  };
  const filaV = (v) => {
    const e = estado(v);
    return '<a class="fila" href="#v/'.concat(esc(v.id), '">').concat(v.estado === "error" ? '<span class="mini"></span>' : '<img class="mini" src="videos/'.concat(esc(v.id), '.jpg" alt="" loading="lazy">'), "<div><h3>").concat(esc(v.titulo), '</h3><span class="peq sua">').concat(esc(nicho(v.nicho).nombre)).concat(v.segundos ? " \xB7 " + v.segundos + " s" : "", '</span><br><span class="est ').concat(e[0], '">').concat(e[1], "</span></div></a>");
  };
  const filaP = (p) => '<div class="fila"><span class="mini" style="background:#FFD23F"></span><div><h3>'.concat(esc(p.titulo || "V\xEDdeo nuevo"), '</h3><span class="peq sua">').concat(esc(nicho(p.nicho).nombre), " \xB7 encargado hace ").concat(min(p), ' min</span><br><span class="est run">').concat(min(p) > 75 ? "Tarda m\xE1s de lo normal" : "Haci\xE9ndose", "</span>").concat(min(p) > 75 ? '<br><button class="txt" data-a="repetir" data-v="'.concat(esc(p.pedido), '">Volver a encargarlo</button>') : "", "</div></div>");
  const horas = () => {
    const o = [], n = /* @__PURE__ */ new Date();
    for (let d = 0; d < 4; d++) [9, 14, 18, 21].forEach((h) => {
      const x = new Date(n.getFullYear(), n.getMonth(), n.getDate() + d, h);
      if (x - n > 9e5) o.push([x.toISOString(), (d === 0 ? "Hoy" : d === 1 ? "Ma\xF1ana" : x.toLocaleDateString("es-ES", { weekday: "long", day: "numeric" })) + " a las " + h + ":00"]);
    });
    return o;
  };
  const V = {
    crear() {
      const I = D.ideas.filter((i) => i.nicho === sel);
      return "<h1>Nuevo v\xEDdeo</h1>".concat(malo()).concat(falta()).concat(fnichos(), '\n<form data-f="crear"><label for="f-idea">Idea</label><select id="f-idea" name="idea"><option value="">Escribir la m\xEDa</option>').concat(I.map((i) => '<option value="'.concat(esc(i.id), '" ').concat(form.idea === i.id ? "selected" : "", ">").concat(esc(i.titulo), "</option>")).join(""), '</select>\n<label for="f-tema">').concat(form.idea ? "T\xEDtulo" : "\xBFSobre qu\xE9 va?", '</label><textarea id="f-tema" name="tema" required maxlength="1500">').concat(esc(form.tema || ""), '</textarea>\n<label for="f-ind">Indicaciones, si quieres alguna</label><textarea id="f-ind" name="indicaciones" maxlength="1500">').concat(esc(form.indicaciones || ""), '</textarea>\n<div class="dos"><div><label for="f-voz">Voz</label><select id="f-voz" name="voz">').concat(VOCES.map((v) => '<option value="'.concat(v[0], '" ').concat((form.voz || nicho(sel).voz) === v[0] ? "selected" : "", ">").concat(v[1], "</option>")).join(""), '</select></div><div><label for="f-seg">Duraci\xF3n</label><select id="f-seg" name="segundos">').concat([30, 45, 60, 75].map((s) => '<option value="'.concat(s, '" ').concat(String(form.segundos || 45) === String(s) ? "selected" : "", ">").concat(s, " s</option>")).join(""), '</select></div></div>\n<button class="pri ancho" ').concat(llave() && !ocupado ? "" : "disabled", ">").concat(ocupado ? "Encargando\u2026" : "Crear v\xEDdeo", '</button></form><p class="peq sua" style="margin-top:12px">Claude escribe el guion y hace el v\xEDdeo en la nube. Puedes cerrar la app y apagar el ordenador.</p>');
    },
    videos() {
      const c = enCurso("crear");
      return '<div class="cab"><h1>V\xEDdeos</h1><button class="txt" data-a="recargar">Actualizar</button></div>'.concat(malo()).concat(falta()).concat(c.map(filaP).join("")).concat(D.videos.map(filaV).join("") || (c.length ? "" : "<p>Todav\xEDa no hay v\xEDdeos. Encarga el primero en Crear.</p>"));
    },
    ideas() {
      const I = D.ideas.filter((i) => i.nicho === sel), c = enCurso("ideas").filter((p) => p.nicho === sel);
      return "<h1>Ideas</h1>".concat(malo()).concat(fnichos()).concat(llave() ? '<p style="margin-top:16px">'.concat(c.length ? '<span class="est run">Claude est\xE1 pensando ideas nuevas</span>' : '<button data-a="masideas" '.concat(ocupado ? "disabled" : "", ">Pedir ideas nuevas</button>"), "</p>") : "").concat(I.map((i) => '<div class="idea"><h3>'.concat(esc(i.titulo), '</h3><p class="peq">').concat(esc(i.resumen), '</p><button data-a="usar" data-v="').concat(esc(i.id), '">Usar esta idea</button></div>')).join("") || "<p>No quedan ideas en este nicho. Pide nuevas.</p>", '\n<h2>Otro nicho</h2><form data-f="nicho"><label for="n-t">\xBFDe qu\xE9 ir\xEDa?</label><textarea id="n-t" name="tema" required maxlength="1500" placeholder="Tema, estilo y alguna cuenta que te guste"></textarea><button style="margin-top:10px" ').concat(llave() && !ocupado ? "" : "disabled", ">Crear nicho</button></form>");
    },
    ajustes() {
      const c = llave(), bien = c && !error && !cambiar;
      return "<h1>Ajustes</h1>".concat(malo()).concat(bien ? '<div class="caja" style="background:#B4E04E"><h3>Conectada</h3><p class="peq">La llave est\xE1 guardada aqu\xED. No tienes que hacer nada m\xE1s.</p>'.concat(inicio ? "" : '<p class="peq">\xBFVas a usar la app desde el icono de inicio? El iPhone guarda sus datos aparte: copia la llave, abre la app desde el icono y p\xE9gala en Ajustes.</p><p><button data-a="copiallave">Copiar la llave</button></p>', '<button class="txt" data-a="cambiar">Cambiar la llave</button></div>') : '<div class="caja"><h3>Conectar la app</h3>'.concat(inicio ? '<p class="peq">\xBFYa la conectaste en Safari? \xC1brela all\xED, entra en Ajustes, pulsa \xABCopiar la llave\xBB y p\xE9gala abajo. No hace falta crear otra.</p>' : '<p class="peq">Si vas a usarla desde el icono de inicio, con\xE9ctala all\xED: el iPhone guarda sus datos aparte.</p>', '<p class="peq">La llave se guarda solo en este m\xF3vil y \xFAnicamente sirve para este repositorio.</p><ol class="peq"><li>Abre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub: llave nueva</a>.</li><li>Nombre: <code>centro-nichos</code>. Caducidad: la que prefieras.</li><li>En \xABRepository access\xBB elige \xABOnly select repositories\xBB y marca <code>').concat(esc(repo().split("/")[1]), '</code>.</li><li>En \xABPermissions\xBB a\xF1ade \xABContents\xBB con \xABRead and write\xBB.</li><li>Genera la llave, c\xF3piala y p\xE9gala aqu\xED.</li></ol>\n<form data-f="llave"><label for="a-l">Llave de GitHub</label><input id="a-l" name="llave" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" ').concat(c ? 'placeholder="Guardada"' : "required", '><label for="a-r">Repositorio</label><input id="a-r" name="repo" value="').concat(esc(repo()), '" autocapitalize="off" spellcheck="false" required><button class="pri ancho" style="margin-top:14px" ').concat(ocupado ? "disabled" : "", ">").concat(ocupado ? "Comprobando\u2026" : "Guardar y comprobar", "</button></form>").concat(c ? '<button class="txt" data-a="olvidar">Quitar la llave de este m\xF3vil</button>' : "", "</div>"), '\n<h2>Publicar solo</h2><p class="peq">Para que Claude publique, conecta tus redes en Buffer y Buffer en los conectores de tu cuenta de Claude. Despu\xE9s marca esta casilla.</p><label class="chk"><input type="checkbox" data-c="buffer" ').concat(LS.get("buffer") ? "checked" : "", ">Ya he conectado Buffer</label>\n").concat(c && D.nichos.length ? '<h2>Cuentas de cada nicho</h2><p class="peq">Solo el nombre de usuario, para que cada v\xEDdeo salga en su cuenta. Nunca escribas aqu\xED contrase\xF1as.</p>'.concat(D.nichos.map((n) => '<form class="caja" data-f="cuentas" data-v="'.concat(esc(n.id), '"><h3>').concat(esc(n.nombre), "</h3>").concat(REDES.map((k) => '<label for="c-'.concat(esc(n.id), "-").concat(k[0], '">').concat(k[1], '</label><input id="c-').concat(esc(n.id), "-").concat(k[0], '" name="').concat(k[0], '" value="').concat(esc((n.cuentas || {})[k[0]]), '" placeholder="@usuario" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60">')).join(""), '<button style="margin-top:14px" ').concat(ocupado ? "disabled" : "", ">Guardar cuentas</button></form>")).join("")) : "", '\n<h2>Ponerla en la pantalla de inicio</h2><p class="peq">En Safari, pulsa Compartir y despu\xE9s \xABA\xF1adir a pantalla de inicio\xBB. Despu\xE9s abre la app desde el icono y con\xE9ctala all\xED.</p>');
    },
    v(id) {
      const v = D.videos.find((x) => x.id === id);
      if (!v) return "<h1>V\xEDdeo</h1>".concat(malo(), '<p>Este v\xEDdeo no est\xE1 en la lista.</p><a class="bot" href="#videos">Ver todos</a>');
      const e = estado(v), u = "videos/" + encodeURIComponent(v.id), r = v.publicado || {}, b = LS.get("buffer") && llave(), h = (k) => r[k] && r[k].estado !== "error";
      return '<p><a href="#videos">V\xEDdeos</a></p><h1>'.concat(esc(v.titulo), "</h1>").concat(malo()).concat(v.estado === "error" ? '<div class="caja"><p>'.concat(esc(v.motivo || "No se ha podido hacer."), '</p><button data-a="rehacer" data-v="').concat(esc(v.id), '">Encargarlo otra vez</button></div>') : '<video src="'.concat(u, '.mp4" poster="').concat(u, '.jpg" controls playsinline preload="none"></video><div class="dos"><a class="bot pri" href="').concat(u, '.mp4" download="').concat(esc(v.id), '.mp4">Descargar</a><button data-a="rehacer" data-v="').concat(esc(v.id), '">Hacer otra versi\xF3n</button></div>'), '\n <p><span class="est ').concat(e[0], '">').concat(e[1], "</span></p>").concat(REDES.filter((k) => r[k[0]]).map((k) => {
        const x = r[k[0]];
        return '<p class="peq">'.concat(k[1], ": ").concat(x.estado === "programado" ? "programado" : x.estado === "ok" ? /^https:\/\//.test(x.url || "") ? '<a href="'.concat(esc(x.url), '" target="_blank" rel="noopener">publicado</a>') : "publicado" : esc(x.motivo || "no ha salido"), "</p>");
      }).join(""), "\n ").concat(v.estado === "error" ? "" : '<h2>Textos</h2><form data-f="publicar" data-v="'.concat(esc(v.id), '">').concat(REDES.map((k) => '<div class="cab"><label for="t-'.concat(k[0], '">').concat(k[1], '</label><button type="button" class="txt" data-a="copiar" data-v="t-').concat(k[0], '">Copiar</button></div><textarea id="t-').concat(k[0], '" name="').concat(k[0], '" rows="4">').concat(esc((v.textos || {})[k[0]]), "</textarea>")).join(""), '<div class="cab"><label for="t-fijado">Comentario fijado</label><button type="button" class="txt" data-a="copiar" data-v="t-fijado">Copiar</button></div><textarea id="t-fijado" rows="2">').concat(esc(v.fijado), "</textarea>\n ").concat(b ? '<h2>Publicar</h2><p class="peq">Se publicar\xE1 en p\xFAblico, con los textos de arriba, en las redes que marques.</p>'.concat(REDES.map((k) => '<label class="chk"><input type="checkbox" name="r-'.concat(k[0], '" ').concat(h(k[0]) ? "disabled" : r.manual ? "" : "checked", ">").concat(k[1]).concat(h(k[0]) ? " (ya publicado)" : "", "</label>")).join(""), '<label for="t-cuando">\xBFCu\xE1ndo?</label><select id="t-cuando" name="cuando"><option value="">Ahora</option>').concat(horas().map((x) => '<option value="'.concat(x[0], '">').concat(x[1], "</option>")).join(""), '</select><button class="pri ancho" style="margin-top:14px" ').concat(ocupado || e[1] === "Publicando" ? "disabled" : "", ">").concat(e[1] === "Publicando" ? "Publicando\u2026" : "Publicar", "</button>") : "", "</form>"), "\n ").concat(llave() ? '<h2>Gestionar</h2><div class="dos"><button data-a="marcar" data-v="'.concat(esc(v.id), '" ').concat(ocupado ? "disabled" : "", ">").concat(r.manual ? "Quitar marca de publicado" : "Marcar publicado", '</button><button data-a="borrar" data-v="').concat(esc(v.id), '" ').concat(ocupado ? "disabled" : "", ">Borrar v\xEDdeo</button></div>") : "", "\n ").concat(v.guion ? '<h2>Guion</h2><p class="guion peq">'.concat(esc(v.guion), "</p>") : "").concat((v.fuentes || []).length ? "<h2>Fuentes</h2>".concat(v.fuentes.map((f) => '<p class="peq">'.concat(esc(f.claim || f.dato), " ").concat(/^https:\/\//.test(f.url) ? '<a href="'.concat(esc(f.url), '" target="_blank" rel="noopener">Ver fuente</a>') : "", "</p>")).join("")) : "");
    }
  };
  const ruta = () => {
    const h = decodeURIComponent(location.hash.slice(1)).split("/");
    return V[h[0]] ? h : ["crear"];
  };
  function pintar() {
    if (!D.nichos.some((n) => n.id === sel)) sel = (D.nichos[0] || {}).id || "";
    const h = ruta();
    app.innerHTML = V[h[0]](h[1]);
    $("#nav").innerHTML = [["crear", "Crear"], ["videos", "V\xEDdeos"], ["ideas", "Ideas"], ["ajustes", "Ajustes"]].map((k) => '<a href="#'.concat(k[0], '" ').concat(h[0] === k[0] || h[0] === "v" && k[0] === "videos" ? 'aria-current="page"' : "", ">").concat(k[1], "</a>")).join("");
  }
  const leeForm = () => {
    const f = $("form[data-f=crear]");
    if (f) ["idea", "tema", "indicaciones", "voz", "segundos"].forEach((k) => {
      form[k] = f.elements[k].value;
    });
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
    nicho(v) {
      leeForm();
      sel = v;
      form = { tema: form.idea ? "" : form.tema, indicaciones: form.indicaciones };
      pintar();
    },
    usar(v) {
      const i = D.ideas.find((x) => x.id === v);
      sel = i.nicho;
      form = { idea: v, tema: i.titulo };
      location.hash = "crear";
      scrollTo(0, 0);
    },
    masideas: () => con(async () => {
      await pedir({ tipo: "ideas", nicho: sel, titulo: nicho(sel).nombre });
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
        location.hash = "videos";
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
        await cargar();
        location.hash = "videos";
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
  const F = {
    cuentas: (f) => {
      const id = f.dataset.v, c = {};
      REDES.forEach((k) => {
        c[k[0]] = f.elements[k[0]].value.trim().slice(0, 60);
      });
      con(async () => {
        await editar("nichos.json", "Cuentas", (d) => {
          const n = d.nichos.find((y) => y.id === id);
          if (n) n.cuentas = c;
        });
        await cargar();
        di("Cuentas guardadas.");
      });
    },
    crear: (f) => {
      leeForm();
      const i = D.ideas.find((x) => x.id === form.idea), d = Object.assign({}, form);
      con(async () => {
        await pedir({ tipo: "crear", nicho: sel, idea: i ? i.id : "", titulo: d.tema.trim().split("\n")[0].slice(0, 110), tema: i ? [d.tema, i.resumen, i.debate].join("\n") : d.tema, indicaciones: d.indicaciones, voz: d.voz, segundos: +d.segundos });
        form = {};
        location.hash = "videos";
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
          location.hash = "crear";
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
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (b) A[b.dataset.a](b.dataset.v);
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    F[e.target.dataset.f](e.target);
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "f-idea") {
      leeForm();
      const i = D.ideas.find((x) => x.id === form.idea);
      form.tema = i ? i.titulo : "";
      pintar();
    }
    if (e.target.dataset.c === "buffer") LS.set("buffer", e.target.checked ? "1" : "");
  });
  addEventListener("hashchange", () => {
    pintar();
    scrollTo(0, 0);
  });
  const quieto = () => !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") && ["videos", "ideas"].indexOf(ruta()[0]) >= 0;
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
