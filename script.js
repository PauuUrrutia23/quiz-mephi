function irAlQuiz() {
    // Aquí puedes redirigir a tu archivo quiz.html cuando diga que sí
    window.location.href = "quiz.html";
}

function mostrarRechazo() {
    // Oculta la bienvenida y muestra la pantalla de rechazo
    document.getElementById('pantalla-bienvenida').classList.add('oculto');
    document.getElementById('pantalla-rechazo').classList.remove('oculto');
}

function regresarBienvenida() {
    // Oculta la pantalla de rechazo y regresa a la bienvenida
    document.getElementById('pantalla-rechazo').classList.add('oculto');
    document.getElementById('pantalla-bienvenida').classList.remove('oculto');
}

const preguntas = [
    {
        titulo: "1. Cuando una situación pone a prueba tus principios o a las personas que te importan, ¿cuál de estas formas de reaccionar se acerca más a ti?",
        opciones: [
            { texto: "Mantengo una actitud fría y distante. El pasado me ha vuelto reservado, pero mi sentido del deber me lleva a hacer lo correcto, aunque tenga que cargar con ello.", resultado: "A" },
            { texto: "Respondo con cinismo y sarcasmo. Desconfío de los demás y prefiero depender de mi inteligencia antes que mostrar sentimientos o confiar en alguien.", resultado: "B" },
            { texto: "Afronto las dificultades con calma y determinación. Confío en mi voluntad y mi valor para seguir adelante y proteger lo que considero importante.", resultado: "C" },
            { texto: "Me frustra que me subestimen y puedo reaccionar impulsivamente. Cuando algo me importa, estoy dispuesto a correr grandes riesgos para defenderlo.", resultado: "D" },
            { texto: "Tiendo a cuestionarme y mirar hacia dentro. Busco entender quién soy, superar mi tristeza y recuperar aquello que siento que he perdido.", resultado: "E" },
            { texto: "Cuando alguien que quiero está en problemas, actúo con energía y optimismo. Creo que mis vínculos con los demás son una fuente de fuerza.", resultado: "F" },
            { texto: "Sigo mi propio instinto y rechazo que otros me digan cómo actuar. Valoro mi libertad, la aventura y no temo correr riesgos.", resultado: "G" },
            { texto: "Mantengo las distancias y confío principalmente en mí mismo. No necesito a los demás y prefiero actuar a mi manera, incluso con frialdad.", resultado: "H" },
            { texto: "Enfrento los problemas con entusiasmo y optimismo. Mis ideales, sueños y sentido del honor están por encima del miedo al peligro.", resultado: "I" },
            { texto: "Suelo afrontar las cosas con humor y despreocupación. Amo la libertad y la aventura, pero arriesgaría todo por alguien que me importa.", resultado: "J" }
        ]
    },
    {
        titulo: "2. ¿Cómo sueles comportarte cuando asistes a una fiesta, celebración o evento donde hay mucha gente que no conoces?",
        opciones: [
            { texto: "Prefiero mantenerme apartado y observar. No suelo sentirme cómodo interactuando con demasiada gente y me cuesta confiar rápidamente.", resultado: "A" },
            { texto: "Me cuesta soportar ciertos ambientes sociales y puedo reaccionar con sarcasmo o humor extraño. Prefiero hacer lo mío antes que esforzarme por encajar.", resultado: "B" },
            { texto: "Soy educado y atento con los demás, aunque suelo mantener un perfil bajo. Si alguien necesita ayuda, no dudo en echar una mano.", resultado: "C" },
            { texto: "Tiendo a ser ruidoso y llamar la atención. Me molesta sentir que me tratan como si fuera menos capaz y puedo reaccionar mal si alguien me provoca.", resultado: "D" },
            { texto: "Puedo sentirme bastante fuera de lugar. Aunque esté rodeado de personas, a veces prefiero quedarme pensando en mis cosas antes que participar.", resultado: "E" },
            { texto: "Suelo entrar con mucha energía y ganas de conocer gente. Me gusta conversar, hacer amigos y disfrutar el momento con los demás.", resultado: "F" },
            { texto: "Voy a mi ritmo y hago lo que me apetece. Me gusta bromear y divertirme, pero si dejo de pasarlo bien, no tengo problema en marcharme.", resultado: "G" },
            { texto: "No suelo mostrar demasiado interés por socializar. Si estoy allí, prefiero mantenerme al margen y hacer lo que considero necesario.", resultado: "H" },
            { texto: "Intento disfrutar al máximo y contagiar mi entusiasmo a los demás. Me gusta bailar, conversar y asegurarme de que todos lo estén pasando bien.", resultado: "I" },
            { texto: "Busco divertirme y hacer reír a los demás. Me gusta bromear y aprovechar la ocasión para pasar un buen rato con buena compañía.", resultado: "J" }
        ]
    },
    {
        titulo: "3. ¿Cómo sueles actuar cuando tienes muchas tareas y entregas importantes de la universidad al mismo tiempo?",
        opciones: [
            { texto: "Me aparto y me concentro en terminar todo por mi cuenta. Aunque la presión me afecte, prefiero guardármela y seguir trabajando hasta cumplir.", resultado: "A" },
            { texto: "Me encierro a trabajar intensamente y confío completamente en mis propias capacidades. Puedo obsesionarme con resolverlo todo por mí mismo y frustrarme si algo no sale como quiero.", resultado: "B" },
            { texto: "Organizo mis pendientes y avanzo uno por uno con disciplina. Prefiero mantener la calma, cumplir con mis responsabilidades y asegurarme de que todo quede terminado.", resultado: "C" },
            { texto: "Me frustro cuando veo que se acumula demasiado trabajo. Suelo querer resolverlo todo de golpe, trabajando a toda velocidad para quitármelo de encima.", resultado: "D" },
            { texto: "Puedo sentirme abrumado y comenzar a cuestionarme qué estoy haciendo o si realmente soy capaz de hacerlo. Necesito entender bien las cosas antes de poder avanzar.", resultado: "E" },
            { texto: "Intento mantener una actitud positiva y afrontar las tareas con energía. Incluso cuando son muchas, trato de convencerme de que todo saldrá bien si sigo adelante.", resultado: "F" },
            { texto: "No me gusta complicarme demasiado. Puedo dejar varias cosas para el último momento y luego resolverlas rápidamente, improvisando sobre la marcha.", resultado: "G" },
            { texto: "Prefiero trabajar completamente a mi manera y depender lo menos posible de otros. Incluso bajo mucha presión, intento mantener el control y resolver cada problema por mi cuenta.", resultado: "H" },
            { texto: "Procuro mantenerme motivado y ver las tareas como un desafío que puedo superar. Aunque sean muchas, intento no perder el entusiasmo ni dejar que la presión me desanime.", resultado: "I" },
            { texto: "Intento sacar adelante las tareas sin perder demasiado la diversión. Suelo buscar formas ingeniosas o entretenidas de hacerlas y, si puedo, terminar rápido para volver a hacer lo que me gusta.", resultado: "J" }
        ]
    },
    {
        titulo: "4. ¿Cómo sueles demostrarle cariño a la persona que amas?",
        opciones: [
            { texto: "Me cuesta expresar directamente lo que siento. Prefiero demostrarlo estando presente, ayudando cuando hace falta y protegiendo a esa persona, aunque no siempre sepa cómo decirlo.", resultado: "A" },
            { texto: "Puedo expresarlo de una forma poco convencional, usando bromas, sarcasmo o incluso molestando un poco. Aunque no sea evidente, cuando alguien me importa, pienso mucho en esa persona.", resultado: "B" },
            { texto: "Lo demuestro principalmente con acciones. Estoy pendiente de esa persona, la ayudo cuando lo necesita y procuro estar ahí sin necesidad de decir demasiado.", resultado: "C" },
            { texto: "Soy bastante directo e intenso con mis emociones. Puedo discutir o frustrarme fácilmente, pero cuando quiero a alguien, haría mucho por protegerla y asegurarme de que esté bien.", resultado: "D" },
            { texto: "Me apego profundamente a las personas que quiero. Valoro mucho los pequeños momentos juntos y puedo sentir un fuerte miedo a perder aquello que hemos construido.", resultado: "E" },
            { texto: "Soy muy expresivo y afectuoso. Me gusta compartir tiempo, demostrar lo mucho que quiero a esa persona y hacerle sentir que nunca está sola.", resultado: "F" },
            { texto: "Lo demuestro pasando buenos momentos juntos. Me gusta bromear, hacer cosas espontáneas y darle libertad, pero si necesita de mí, siempre estaré dispuesto a aparecer.", resultado: "G" },
            { texto: "No suelo ser demasiado afectuoso ni decir lo que siento. Prefiero demostrarlo con hechos y permanecer al lado de esa persona cuando realmente importa.", resultado: "H" },
            { texto: "Soy abierto y entusiasta al demostrar cariño. Me gusta hacer sentir especial a la persona que amo, apoyarla en sus sueños y recordarle cuánto significa para mí.", resultado: "I" },
            { texto: "Suelo demostrarlo con humor, coqueteo y mucha cercanía. Me gusta hacer que esa persona se divierta, pero también estoy dispuesto a arriesgarme o hacer lo que sea necesario por ella.", resultado: "J" }
        ]
    },
    {
        titulo: "5. Cuando estás triste o estresado, ¿cómo sueles afrontarlo?",
        opciones: [
            { texto: "Me lo guardo y trato de seguir funcionando como si nada. Prefiero procesarlo por mi cuenta antes que preocupar a los demás.", resultado: "A" },
            { texto: "Me obsesiono con alguna actividad, proyecto o cosa que pueda controlar para distraerme de lo que siento.", resultado: "B" },
            { texto: "Intento mantener la calma y seguir adelante. No me gusta quedarme demasiado tiempo atrapado en mis problemas.", resultado: "C" },
            { texto: "Me pongo de mal humor o más impulsivo de lo normal. Puedo desquitarme un poco, pero eventualmente intento solucionar aquello que me está afectando.", resultado: "D" },
            { texto: "Me encierro bastante en mí mismo y empiezo a darle vueltas a lo que está pasando, especialmente si siento que puedo perder a alguien o algo importante.", resultado: "E" },
            { texto: "Busco estar con otras personas. Hablar, salir o pasar tiempo con quienes quiero suele ayudarme a recuperar el ánimo.", resultado: "F" },
            { texto: "Intento distraerme haciendo algo que me divierta o buscando nuevas experiencias. Prefiero mantenerme en movimiento antes que quedarme preocupándome.", resultado: "G" },
            { texto: "Me aíslo y trato de resolverlo completamente por mi cuenta. No me gusta mostrar cuando algo me afecta y prefiero mantener el control.", resultado: "H" },
            { texto: "Intento mantener una actitud positiva y seguir adelante, incluso si la situación es difícil. Suelo apoyarme en mis propios valores y en las personas que quiero.", resultado: "I" },
            { texto: "Al principio intento hacer como si nada y mantener el buen humor, pero cuando la situación realmente me supera puedo encerrarme en mí mismo y cuestionarme muchas cosas.", resultado: "J" }
        ]
    },
    {
        titulo: "6. ¿Qué hobby te identifica más o cuál te interesaría más practicar?",
        opciones: [
            { texto: "Escuchar música, jugar videojuegos o disfrutar de un tiempo tranquilo a solas.", resultado: "A" },
            { texto: "Investigar, aprender cosas complejas y experimentar con proyectos personales.", resultado: "B" },
            { texto: "Hacer senderismo, acampar y explorar lugares nuevos.", resultado: "C" },
            { texto: "Tocar música, jugar videojuegos o practicar algo para liberar tensión.", resultado: "D" },
            { texto: "Jugar videojuegos, escuchar música o pasar una tarde tranquila con amigos.", resultado: "E" },
            { texto: "Viajar, conocer lugares nuevos y probar actividades diferentes.", resultado: "F" },
            { texto: "Practicar deportes, correr, andar en bicicleta o mantenerme constantemente activo.", resultado: "G" },
            { texto: "Entrenar, practicar una habilidad individual y tratar de mejorar constantemente.", resultado: "H" },
            { texto: "Practicar deportes, jugar videojuegos y salir a divertirme con amigos.", resultado: "I" },
            { texto: "Ver películas/series, escuchar música, jugar videojuegos o hacer algo creativo.", resultado: "J" }
        ]
    },
    {
        titulo: "7. Cuando tienes la oportunidad de aprender algo nuevo o descubrir algo que no conoces, ¿qué es lo que más se parece a tu forma de actuar?",
        opciones: [
            { texto: "Prefiero ir con calma y evaluar primero si realmente vale la pena adentrarme en algo nuevo; no suelo cambiar mi forma de hacer las cosas sin una buena razón.", resultado: "A" },
            { texto: "Me da mucha curiosidad entender cómo funcionan las cosas y descubrir nuevas ideas; si algo despierta mi interés, puedo obsesionarme con investigarlo a fondo.", resultado: "B" },
            { texto: "Me interesa explorar y probar cosas nuevas por mi cuenta, especialmente si puedo descubrir nuevos lugares, habilidades o formas de hacer las cosas.", resultado: "C" },
            { texto: "Si aparece algo nuevo o inesperado, probablemente me lance a probarlo y vea qué ocurre; prefiero aprender haciendo que quedarme pensando demasiado.", resultado: "D" },
            { texto: "Me interesa descubrir cosas nuevas, especialmente cuando me ayudan a entender mejor quién soy, qué me rodea o qué está pasando realmente.", resultado: "E" },
            { texto: "Lo desconocido me entusiasma; me gusta conocer cosas, lugares y experiencias diferentes, y normalmente intento descubrir qué tienen para ofrecer.", resultado: "F" },
            { texto: "Si algo nuevo parece divertido o emocionante, quiero probarlo de inmediato; me aburre demasiado quedarme siempre haciendo lo mismo.", resultado: "G" },
            { texto: "No necesito experimentar con todo, pero si algo despierta mi interés o puede ayudarme a comprender mejor una situación, investigaré hasta encontrar respuestas.", resultado: "H" },
            { texto: "Me gusta probar cosas nuevas y vivir experiencias diferentes; si algo parece interesante o emocionante, probablemente quiera descubrirlo por mí mismo.", resultado: "I" },
            { texto: "Me encanta descubrir cosas nuevas, conocer lugares, probar experiencias diferentes y dejarme llevar por la curiosidad del momento.", resultado: "J" }
        ]
    },
    {
        titulo: "8. Imagina que entras a una tienda llena de artículos de algo que te encanta y tienes muchísimo dinero. ¿Qué harías?",
        opciones: [
            { texto: "Compraría solo lo que realmente necesito o algo que tenga un valor especial para mí.", resultado: "A" },
            { texto: "Me interesaría especialmente lo más raro, tecnológico o novedoso de la tienda; probablemente investigaría todo antes de comprar.", resultado: "B" },
            { texto: "Recorrería toda la tienda, exploraría los artículos y compraría cosas útiles para mis aventuras.", resultado: "C" },
            { texto: "Si encuentro algo que realmente me gusta, me lo compro sin pensarlo demasiado.", resultado: "D" },
            { texto: "Compraría algunos objetos que me recuerden a buenos momentos o que pueda disfrutar con amigos.", resultado: "E" },
            { texto: "Querría comprar de todo! Especialmente cosas curiosas, divertidas y que nunca haya visto antes.", resultado: "F" },
            { texto: "Iría directamente por las cosas más geniales y llamativas, probablemente comprando más de lo que debería.", resultado: "G" },
            { texto: "Miraría tranquilamente la tienda y compraría únicamente aquello que realmente considere valioso.", resultado: "H" },
            { texto: "Me emocionaría bastante y compraría varias cosas que me gusten, especialmente si puedo disfrutarlas con mis amigos.", resultado: "I" },
            { texto: "Me dejaría llevar por la emoción y probablemente terminaría comprando un montón de cosas porque '¡ya tendré tiempo de arrepentirme después!'", resultado: "J" }
        ]
    },
    {
        titulo: "9. Imagina que vas a un café tranquilo con un amigo, ¿de qué hablarías o qué te gustaría platicar?",
        opciones: [
            { texto: "Hablaría de cosas tranquilas y cotidianas, como cómo nos ha ido últimamente, el trabajo, los amigos o alguna experiencia que hayamos tenido juntos. No hablaría demasiado de mí mismo.", resultado: "A" },
            { texto: "Hablaría de algún tema científico, tecnológico o extraño que haya descubierto recientemente, intentando explicarlo a fondo y demostrar lo interesante que es.", resultado: "B" },
            { texto: "Probablemente hablaría poco. Me gustaría escuchar a mi amigo y conversar sobre lugares que hemos visitado, aventuras o cosas que nos gustaría explorar.", resultado: "C" },
            { texto: "Hablaría de cosas cotidianas, videojuegos, peleas, trabajo o alguna anécdota graciosa. Probablemente terminaría quejándome de alguien mientras me río.", resultado: "D" },
            { texto: "Hablaría de mis amigos, recuerdos y cosas simples que hayamos hecho juntos. Me gustaría que fuera una conversación tranquila donde ambos pudiéramos disfrutar de la compañía.", resultado: "E" },
            { texto: "Hablaría de cualquier cosa que se me ocurra: aventuras, personas que he conocido, lugares nuevos, amigos y cosas que me emocionen. Probablemente saltaría de un tema a otro.", resultado: "F" },
            { texto: "Hablaría de aventuras, carreras, lugares que quiero conocer y cosas emocionantes que me hayan pasado. Probablemente también presumiría un poco de alguna hazaña.", resultado: "G" },
            { texto: "Preferiría una conversación tranquila y sin demasiadas tonterías. Hablaría de objetivos, experiencias pasadas o algún tema serio, aunque tampoco me molestaría simplemente escuchar.", resultado: "H" },
            { texto: "Hablaría de aventuras, amigos, trabajo y anécdotas personales. Sería bastante espontáneo y probablemente terminaría contando alguna historia exagerada de mis experiencias.", resultado: "I" },
            { texto: "Hablaría de aventuras, viajes y personas interesantes que haya conocido. También bromearía bastante y probablemente intentaría hacer la conversación más divertida y coqueta.", resultado: "J" }
        ]
    },
    {
        titulo: "10. Una frase importante y de cariño que le dirías a tu novia si estuvieras a solas con ella.",
        opciones: [
            { texto: "«No soy muy bueno diciendo estas cosas… pero quiero que sepas que, mientras estés conmigo, no tienes que cargar con todo tú sola. Voy a estar aquí.»", resultado: "A" },
            { texto: "«He intentado comprender muchas cosas en mi vida, pero hay algo que todavía no logro explicar: por qué alguien como tú consigue alterar completamente mi forma de pensar.»", resultado: "B" },
            { texto: "«No necesito saber qué nos espera mañana. Mientras pueda caminar a tu lado, encontraré la manera de llegar contigo hasta donde sea.»", resultado: "C" },
            { texto: "«Puede que no sepa decir las cosas de la forma más bonita, pero eres alguien por quien siempre estaría dispuesto a pelear. No voy a dejar que estés sola.»", resultado: "D" },
            { texto: "«Contigo siento que puedo ser yo mismo. No necesito entender quién soy por completo mientras pueda estar aquí, contigo, siendo feliz.»", resultado: "E" },
            { texto: "«Si pudiera elegir cualquier lugar del mundo para estar ahora mismo, seguiría eligiendo este. Porque estás tú.»", resultado: "F" },
            { texto: "«No importa cuántas aventuras me queden por vivir; siempre quiero tener a alguien increíble como tú esperándome para compartirlas.»", resultado: "G" },
            { texto: "«No necesito que entiendas todo lo que llevo dentro. Solo quiero que sepas que eres alguien que decidí proteger y conservar en mi vida.»", resultado: "H" },
            { texto: "«¡Sabes qué! Después de todo lo que he vivido, encontrar a alguien como tú es probablemente lo mejor que me pudo pasar. Y pienso aprovechar cada momento contigo.»", resultado: "I" },
            { texto: "«Puedo bromear y hacerme el despreocupado todo lo que quieras, pero cuando se trata de ti hablo en serio: quiero que nunca olvides lo importante que eres para mí.»", resultado: "J" }
        ]
    }
];


const textosResultados = {
    "A": {
        texto: "Cloud: Tiendes a un perfil reservado, protector y fiel a su deber.",
        extra: "Tu Novia es como Tifa: fuerte, compasiva y el pilar incondicional de los que ama.❤️",
        nota: "Nota: lesgo... soy Tifa c:, mi yo de videojuego hehe",
        img1: "img/cloud_1.jpg",
        img2: "img/cloud_2.webp"
    },
    "B": {
        texto: "Add: Tiendes a un perfil analítico, independiente y profundamente curioso.",
        extra: "Tu Novia es como Eve: protectora, leal hasta el extremo y con un corazón gigantesco bajo una fachada seria. 💛 ",
        nota: "Nota: JAKSD NO ME PREGUNTES POR QUE LO PUSE SOLO SE QUE TIENES UNA OBSESION CON LA EVE XD, aunque si te salio este man... vaya jajaja",
        img1: "img/add_1.jpg",
        img2: "img/add_2.png"
    },
    "C": {
        texto: "Link: Tiendes a un perfil calmado, determinado y enfocado en la acción.",
        extra: "Tu Novia es como Zelda: sabia, resiliente y de una determinación incansable ante la adversidad. 💛 ",
        nota: "Nota: Jejeje soy una princesita y te friendzoneo xd",
        img1: "img/link_1.jpg",
        img2: "img/link_2.jpg"
    },
    "D": {
        texto: "Nero: Tiendes a un perfil intenso, apasionado y directo ante los conflictos. ",
        extra: "Tu Novia es como Kyrie: de alma dulce, pacífica y con una voz que transmite paz. 🤍 ",
        nota: "Nota: Deberia dedicarme al canto :D",
        img1: "img/nero_1.webp",
        img2: "img/nero_2.jpg"
    },
    "E": {
        texto: "Roxas: Tiendes a un perfil reflexivo, empático y muy vinculado a sus afectos. ",
        extra: "Tu Novia es como Xion: profundamente empática, leal y dispuesta a darlo todo por proteger a sus amigos. 🩶",
        nota: "Nota: Soy la Bella Xion!!",
        img1: "img/roxas_1.png",
        img2: "img/roxas_2.jpg"
    },
    "F": {
        texto: "Sora: Tiendes a un perfil enérgico, optimista y centrado en sus seres queridos.",
        extra: "Tu Novia es como Kairi: cálida, luminosa y el ancla emocional que siempre trae esperanza. ❤️",
        nota: "Nota: Jsjsj siempre me he imaginado a ti y a mi como estos dos XD",
        img1: "img/sora_1.png",
        img2: "img/sora_2.jpg"
    },
    "G": {
        texto: "Sonic: Tiendes a un perfil libre, aventurero y guiado por su propio instinto.",
        extra: "Tu Novia es como Amy: enérgica, apasionada, sensible y con un optimismo que ilumina cualquier lugar. 🩷 Nota: Soy la llorona ñooo",
        nota: "Nota: Soy la llorona ñooo",
        img1: "img/sonic_1.jpg",
        img2: "img/sonic_2.jpg"
    },
    "H": {
        texto: "Shadow: Tiendes a un perfil autosuficiente, reservado y enfocado en sus metas.",
        extra: "Tu Novia es como Maria: de espíritu puro, bondadoso y con una profunda vocación de cuidar a los demás.💛 ",
        nota: "Nota: Ojala no me fusilen",
        img1: "img/shadow_1.png",
        img2: "img/shadow_2.jpg"
    },
    "I": {
        texto: "Zack Fair: Tiendes a un perfil entusiasta, idealista y guiado por un gran honor.",
        extra: "Tu Novia es como Aerith: alegre, carismática, de espíritu libre y con una intuición única para conectar con el mundo.💚 ",
        nota: "Nota: yo no te engañare con clous grr",
        img1: "img/zack_1.jpg",
        img2: "img/zack_2.png"
    },
    "J": {
        texto: "Yitan: Tiendes a un perfil divertido, despreocupado pero profundamente leal.",
        extra: "Tu Novia es como Garnet: decidida, noble, de gran madurez y dispuesta a romper cualquier regla por lo correcto. ❤️",
        nota: "Nota: soy una princesa y tu eres un ogrooo",
        img1: "img/yitan_1.jpg",
        img2: "img/yitan_2.jpg"
    }
};

let indiceActual = 0;
let conteoResultados = {};
let historialRespuestas = [];

function empezarQuiz() {
    document.getElementById('pantalla-bienvenida').classList.add('oculto');
    document.getElementById('pantalla-quiz').classList.remove('oculto');
    indiceActual = 0;
    conteoResultados = { A:0, B:0, C:0, D:0, E:0, F:0, G:0, H:0, I:0, J:0 };
    mostrarPregunta();
}

function mostrarRechazo() {
    document.getElementById('pantalla-bienvenida').classList.add('oculto');
    document.getElementById('pantalla-rechazo').classList.remove('oculto');
}

function regresarBienvenida() {
    document.getElementById('pantalla-rechazo').classList.add('oculto');
    document.getElementById('pantalla-bienvenida').classList.remove('oculto');
}

function mezclarArray(array) {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function mostrarPregunta() {
    if (indiceActual >= preguntas.length) {
        mostrarResultadoFinal();
        return;
    }

    let q = preguntas[indiceActual];
    document.getElementById('indicador-progreso').innerText = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;

    let opcionesAleatorias = mezclarArray(q.opciones);

    let html = `<h2>${q.titulo}</h2>`;
    opcionesAleatorias.forEach(op => {
        html += `<button onclick="seleccionarRespuesta('${op.resultado}')">${op.texto}</button>`;
    });

    document.getElementById('pregunta-box').innerHTML = html;
}

function seleccionarRespuesta(resultadoElegido, indicePregunta) {
    // Guardamos la respuesta elegida en el historial según la pregunta actual
    historialRespuestas[indiceActual] = resultadoElegido;
    
    // Sumamos el punto
    conteoResultados[resultadoElegido]++;
    
    // Avanzamos
    indiceActual++;
    mostrarPregunta();
}

function regresarPregunta() {
    if (indiceActual > 0) {
        // Si ya había respondido esta pregunta antes, restamos el punto anterior
        let respuestaAnterior = historialRespuestas[indiceActual - 1];
        if (respuestaAnterior && conteoResultados[respuestaAnterior] > 0) {
            conteoResultados[respuestaAnterior]--;
        }

        // Retrocedemos el índice
        indiceActual--;
        mostrarPregunta();
    }
}

function mostrarResultadoFinal() {
    document.getElementById('pantalla-quiz').classList.add('oculto');
    document.getElementById('resultado').classList.remove('oculto');

    let ganador = Object.keys(conteoResultados).reduce((a, b) => 
        conteoResultados[a] > conteoResultados[b] ? a : b
    );

    // Obtenemos los datos del ganador del diccionario
    let datosFinales = textosResultados[ganador];

    // Asignamos el texto correctamente
    document.getElementById('texto-resultado').innerText = datosFinales.texto;
    document.getElementById('texto-extra').innerText = datosFinales.extra;
    document.getElementById('texto-nota').innerText = datosFinales.nota;

    // Asignamos las rutas de las imágenes usando las claves correctas (img1 e img2)
    document.getElementById('imagen-resultado-1').src = datosFinales.img1;
    document.getElementById('imagen-resultado-2').src = datosFinales.img2;
}

function reiniciarQuiz() {
    indiceActual = 0;
    conteoResultados = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0, I: 0, J: 0 };
    
    // Ocultar pantalla de resultado y pantalla de música
    document.getElementById('resultado').classList.add('oculto');
    document.getElementById('pantalla-musica-vista').classList.add('oculto');
    
    // Mostrar la pantalla de bienvenida nuevamente
    document.getElementById('pantalla-bienvenida').classList.remove('oculto');
    
    // Pausar y rebobinar el video local para que no siga sonando en segundo plano
    let video = document.getElementById('mi-video-local');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
}

function mostrarPantallaMusica() {
    // Oculta la pantalla de resultados
    document.getElementById('resultado').classList.add('oculto');
    
    // Muestra la pantalla de música
    document.getElementById('pantalla-musica-vista').classList.remove('oculto');
    
    // Reproduce automáticamente el video local en MP4
    let video = document.getElementById('mi-video-local');
    if (video) {
        video.currentTime = 0; // Lo reinicia al principio por si acaso
        video.play().catch(error => {
            console.log("El navegador requiere interacción para reproducir con audio, pero los controles están activos.");
        });
    }
}