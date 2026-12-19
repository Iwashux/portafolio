// Arma la página de un caso a partir de js/casos.js, según el parámetro ?id= de la URL.
document.addEventListener("DOMContentLoaded", () => {
    const main = document.getElementById("caso");
    const id = new URLSearchParams(window.location.search).get("id");
    const caso = id && Object.prototype.hasOwnProperty.call(casos, id) ? casos[id] : null;

    const btnBase =
        "inline-flex items-center gap-2 min-h-[44px] px-6 text-sm font-semibold rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";
    const botones = `
        <div class="mt-16 flex flex-wrap justify-center gap-4">
            <a href="index.html#proyectos" class="${btnBase} text-slate-300 border border-slate-700 hover:border-brand hover:text-brand">
                <i class="fa-solid fa-arrow-left"></i> Ver más proyectos
            </a>
            <a href="index.html#contacto" class="${btnBase} text-white bg-brand-dark hover:bg-brand border border-brand">
                <i class="fa-regular fa-paper-plane"></i> Hablemos
            </a>
        </div>`;

    // Caso que no existe
    if (!caso) {
        document.title = "Caso no encontrado | Eduardo Silva V.";
        main.innerHTML = `
            <div class="text-center py-24">
                <i class="fa-solid fa-magnifying-glass text-5xl text-brand mb-6"></i>
                <h1 class="text-3xl font-bold text-white mb-4">No encontré este caso</h1>
                <p class="text-slate-400">Puede que el enlace esté incompleto o que el caso ya no exista.</p>
                ${botones}
            </div>`;
        return;
    }

    document.title = `Caso: ${caso.titulo} | Eduardo Silva V.`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", caso.intro);

    const estadoClase = caso.estado === "En producción" ? "border-green-500 text-green-400 bg-green-500/10" : "border-yellow-500 text-yellow-400 bg-yellow-500/10";

    const tecnologias = caso.tecnologias.map((t) => `<span class="px-3 py-1 rounded-lg bg-brand-card border border-slate-700">${t}</span>`).join("");

    // Si la cantidad de módulos es impar, el último ocupa las dos columnas
    const modulos = caso.modulos
        .map((m, i) => {
            const ancho = caso.modulos.length % 2 === 1 && i === caso.modulos.length - 1 ? " md:col-span-2" : "";
            return `
                <div class="bg-brand-card p-5 rounded-xl border border-slate-700${ancho}">
                    <h3 class="font-bold text-white mb-2"><i class="fa-solid ${m.icono} text-brand mr-2"></i> ${m.titulo}</h3>
                    <p class="text-sm text-slate-400 leading-relaxed">${m.texto}</p>
                </div>`;
        })
        .join("");

    const secciones = (caso.secciones || [])
        .map((s) => {
            const cuerpo = s.lista
                ? `<ul class="space-y-3 leading-relaxed">${s.lista
                      .map((item) => `<li class="flex gap-3"><i class="fa-solid fa-check text-brand mt-1.5"></i><span>${item}</span></li>`)
                      .join("")}</ul>`
                : `<p class="leading-relaxed">${s.texto}</p>`;
            return `
                <section class="mb-12">
                    <h2 class="text-2xl font-bold text-white mb-4"><i class="fa-solid ${s.icono} text-brand mr-2"></i> ${s.titulo}</h2>
                    ${cuerpo}
                </section>`;
        })
        .join("");

    const capturas = caso.capturas
        .map(
            (c) => `
                <figure>
                    <img src="${c.img}" alt="${c.alt}" class="w-full rounded-xl border border-slate-700" loading="lazy" />
                    <figcaption class="text-sm text-slate-500 mt-2">${c.texto}</figcaption>
                </figure>`,
        )
        .join("");

    main.innerHTML = `
        <div class="mb-12">
            <span class="px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full border ${estadoClase}">${caso.estado}</span>
            <h1 class="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">${caso.titulo}</h1>
            <p class="text-lg leading-relaxed text-slate-400">${caso.intro}</p>
            <div class="flex flex-wrap gap-2 mt-6 text-xs font-semibold">${tecnologias}</div>
        </div>

        <section class="mb-12">
            <h2 class="text-2xl font-bold text-white mb-4"><i class="fa-solid fa-bullseye text-brand mr-2"></i> El desafío</h2>
            <p class="leading-relaxed">${caso.desafio}</p>
        </section>

        <section class="mb-12">
            <h2 class="text-2xl font-bold text-white mb-6"><i class="fa-solid fa-layer-group text-brand mr-2"></i> Qué construí</h2>
            <div class="grid gap-4 md:grid-cols-2">${modulos}</div>
        </section>

        ${secciones}

        <section>
            <h2 class="text-2xl font-bold text-white mb-2"><i class="fa-solid fa-image text-brand mr-2"></i> Capturas</h2>
            ${caso.notaCapturas ? `<p class="text-sm text-slate-500 mb-6">${caso.notaCapturas}</p>` : `<div class="mb-6"></div>`}
            <div class="grid gap-6">${capturas}</div>
        </section>

        ${botones}`;
});
