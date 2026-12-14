
// ELEMENTOS PRINCIPALES
const boton = document.getElementById("entrar");
const inicio = document.getElementById("inicio");
const menu = document.getElementById("menu");
const contenido = document.getElementById("contenido");

// BOTÓN PARA ENTRAR
if (boton && inicio && menu) {
    boton.addEventListener("click", () => {
        inicio.style.display = "none";
        menu.style.display = "block";
    });
}

// TEXTOS DE LAS SECCIONES
const sorpresas = {
    cartas: {
        titulo: "💌 Lo que siento",
        texto: `Marina, no sé muy bien cómo empezar esto.

A veces me cuesta expresar lo que siento,
pero hay algo que llevo tiempo queriendo decirte.

Me pareces una persona especial y, aunque quizás
no encuentre las palabras perfectas, quería que
supieras que has despertado algo bonito en mí.

No quiero que esto sea solamente un mensaje más.
Quería que pudieras conocer una parte de mí
que normalmente me cuesta enseñar. 💗`
    },

    juegos: {
        titulo: "🌙 Mis pensamientos",
        texto: `Quizás le doy demasiadas vueltas a las cosas.

A veces pienso en cómo sería conocerte más,
hablar contigo sin tener que buscar una excusa
y descubrir poco a poco quién eres realmente.

No sé qué puede pasar mañana,
pero sé que me gustaría descubrirlo.`
    },

    regalos: {
        titulo: "🌷 Lo que me gustaría",
        texto: `No voy a prometerte un cuento perfecto.

Me gustaría compartir conversaciones,
risas, momentos sencillos y recuerdos bonitos.

Me gustaría tener la oportunidad de demostrarte
que mis palabras son sinceras.

Sin prisas, sin presión y dejando que todo
suceda de manera natural. ♡`
    },

    rincon: {
        titulo: "💗 Una pregunta para ti",
        texto: `Marina, después de todo lo que quería decirte,
solamente me queda una cosa por preguntarte.

No espero que tengas una respuesta perfecta
ni quiero que sientas ninguna obligación.

Simplemente quería ser sincero contigo.`
    }
};

// MOSTRAR LAS SECCIONES
document.querySelectorAll(".tarjeta").forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        const opcion = tarjeta.dataset.opcion;
        const sorpresa = sorpresas[opcion];

        if (!sorpresa) return;

        contenido.innerHTML = `
            <h2>${sorpresa.titulo}</h2>

            <p style="margin: 20px 0; line-height: 2; white-space: pre-line;">
                ${sorpresa.texto}
            </p>

            ${opcion === "rincon" ? `
                <div class="corazones-final">♡ 💗 ♡ 💕 ♡</div>

                <h3 style="margin: 25px 0;">
                    ¿Me darías una oportunidad para conocernos de otra manera? 💗
                </h3>

                <p style="margin-bottom: 20px;">
                    Sea cual sea tu respuesta, gracias por leerme.
                </p>

                <div class="respuestas">
                    <button id="respuestaSi">Sí, me gustaría 💗</button>
                    <button id="respuestaPensar">Necesito pensarlo 🌷</button>
                </div>

                <p id="mensajeRespuesta"></p>
            ` : ""}
            
            <button id="volver">Volver ♡</button>
        `;

        document.getElementById("volver").addEventListener("click", () => {
            contenido.innerHTML = "";
        });

        // RESPUESTA SÍ
        const respuestaSi = document.getElementById("respuestaSi");

        if (respuestaSi) {
            respuestaSi.addEventListener("click", () => {
                contenido.innerHTML = `
                    <div class="final-especial">
                        <div class="corazones-final">💗 ♡ 💕 ♡ 💗</div>

                        <h2>Marina... 💌</h2>

                        <p>
                            No sabes lo bonito que sería poder empezar
                            esta pequeña historia contigo.
                        </p>

                        <p>
                            Gracias por darme la oportunidad de conocerte
                            de una manera diferente.
                        </p>

                        <p>
                            No quiero correr, quiero disfrutar cada conversación,
                            cada sonrisa y cada momento que podamos compartir.
                        </p>

                        <h3>Quizás este sea el comienzo de algo bonito. 🌷</h3>

                        <div class="corazones-final">♡ 💗 ♡ 💕 ♡</div>
                    </div>

                    <button id="volver">Volver ♡</button>
                `;

                document.getElementById("volver").addEventListener("click", () => {
                    contenido.innerHTML = "";
                });

                crearCorazonesExtra();
            });
        }

        // RESPUESTA NECESITO PENSARLO
        const respuestaPensar = document.getElementById("respuestaPensar");

        if (respuestaPensar) {
            respuestaPensar.addEventListener("click", () => {
                document.getElementById("mensajeRespuesta").textContent =
                    "No pasa nada, Marina. Tómate todo el tiempo que necesites. Gracias por escucharme y por ser sincera conmigo. 🌷";
            });
        }
    });
});

// SORPRESA SECRETA
let toquesSecretos = 0;

const tituloSecreto = document.querySelector("#menu h1");

if (tituloSecreto) {
    tituloSecreto.style.cursor = "pointer";
    tituloSecreto.title = "♡";

    tituloSecreto.addEventListener("click", () => {
        toquesSecretos++;

        if (toquesSecretos === 5) {
            contenido.innerHTML = `
                <div class="carta-secreta">
                    <div class="corazones-final">💌 ♡ 💗</div>

                    <h2>Has encontrado mi secreto...</h2>

                    <p>
                        Marina, quizás esta página tenga muchas palabras,
                        pero hay algo que quiero que sepas.
                    </p>

                    <p>
                        No sé qué nos deparará el futuro,
                        ni si nuestros caminos acabarán coincidiendo.
                    </p>

                    <p>
                        Pero entre tantas personas que existen,
                        me alegra haber tenido la oportunidad
                        de conocerte.
                    </p>

                    <h3>Gracias por existir en mi pequeño mundo. ♡</h3>

                    <div class="corazones-final">🌷 💗 🌷</div>
                </div>

                <button id="volver">Volver ♡</button>
            `;

            document.getElementById("volver").addEventListener("click", () => {
                contenido.innerHTML = "";
            });

            crearCorazonesExtra();
            toquesSecretos = 0;
        }
    });
}

// CREAR UN CORAZÓN FLOTANTE
function crearCorazon() {
    const corazon = document.createElement("div");
    const simbolos = ["💗", "💕", "♡", "🌸", "💖"];

    corazon.textContent = simbolos[
        Math.floor(Math.random() * simbolos.length)
    ];

    corazon.style.position = "fixed";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.bottom = "-30px";
    corazon.style.fontSize = "25px";
    corazon.style.pointerEvents = "none";
    corazon.style.zIndex = "999";

    document.body.appendChild(corazon);

    corazon.animate(
        [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-100vh)", opacity: 0 }
        ],
        { duration: 6000 }
    );

    setTimeout(() => corazon.remove(), 6000);
}

// LLUVIA EXTRA DE CORAZONES
function crearCorazonesExtra() {
    for (let i = 0; i < 20; i++) {
        setTimeout(crearCorazon, i * 150);
    }
}

// CORAZONES AUTOMÁTICOS
setInterval(crearCorazon, 500);
