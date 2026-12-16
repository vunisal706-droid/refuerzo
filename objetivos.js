/* Qué trabajar en cada sesión: convierte el saber básico oficial (muy general) en un objetivo
   concreto y una actividad, según el curso y el trimestre. Nivel medio-bajo, de menos a más.
   Cada línea es «objetivo | actividad». Se usan por orden: sesión 1, sesión 2…
   Comodines: {N} número máximo · {LL} sin llevadas / con llevadas · {LET} letras de 1º */
'use strict';
(function () {
  const L = t => t.trim().split('\n').map(x => x.trim()).filter(Boolean).map(x => { const [o, a] = x.split('|').map(y => y.trim()); return { o, a: a || '' }; });
  // B[área][categoría] = [1.er ciclo, 2.º ciclo, 3.er ciclo]
  const B = { LCL: {}, MAT: {} };
  const lcl = (k, a, b, c) => { B.LCL[k] = [L(a), L(b || a), L(c || b || a)]; };
  const mat = (k, a, b, c) => { B.MAT[k] = [L(a), L(b || a), L(c || b || a)]; };

  // ═══ LENGUA ═══
  lcl('vocabulario', `
    Nombra y clasifica palabras de un mismo tema (casa, cole, comida) | Tarjetas con dibujos: nombrar, decir una frase y agrupar por familias.
    Une cada palabra con su contrario (grande-pequeño, alto-bajo) | Juego de parejas de contrarios y después escribir dos de ellas.
    Distingue si una palabra nombra a uno o a varios (gato-gatos) | Cambiar de uno a varios con dibujos y rodear la «s» o «es» final.
    Distingue nombre, acción y cualidad en frases cortas | Colorear: azul el nombre, rojo la acción y verde cómo es.
    Usa las palabras nuevas en una frase propia | Elegir tres tarjetas y decir o escribir una frase con cada una.`, `
    Encuentra sinónimos y antónimos de palabras conocidas | Parejas con tarjetas y sustituir la palabra dentro de una frase.
    Forma familias de palabras a partir de una dada (pan, panadero, panadería) | Árbol de palabras: raíz en el tronco y familia en las ramas.
    Reconoce sustantivos, adjetivos y verbos en una oración | Subrayar con tres colores en un texto de cuatro líneas.
    Averigua el significado de una palabra por el texto | Leer el párrafo, proponer un significado y comprobarlo.`, `
    Forma palabras derivadas con prefijos y sufijos frecuentes | Rueda de prefijos (des-, in-, re-) y sufijos (-ero, -ito, -oso).
    Ordena familias de palabras y encuentra la palabra primitiva | Clasificar tarjetas por familias y separar la raíz.
    Distingue palabras que suenan igual y significan otra cosa (hola-ola) | Completar frases eligiendo la correcta.
    Sustituye palabras repetidas por sinónimos | Reescribir un párrafo corto sin repetir palabras.`);
  lcl('lectora', `
    Lee sílabas y palabras {LET} | Panel silábico y lectura de diez palabras en voz alta.
    Lee frases cortas y las une con su dibujo | Cinco frases con cinco dibujos para emparejar.
    Responde a quién y qué pasa después de leer un texto muy corto | Leer juntos tres o cuatro líneas y contestar señalando en el texto.
    Pone en orden lo que ha leído: primero, después y al final | Tres viñetas o tres frases para ordenar.`, `
    Lee en voz alta un texto corto respetando puntos y comas | Lectura repetida: primero lee la maestra, después a la vez y después solo.
    Encuentra en el texto la respuesta a preguntas literales | Contestar cuatro preguntas subrayando dónde lo pone.
    Dice de qué trata el texto con una frase | Elegir entre tres títulos y explicar por qué.
    Saca una conclusión sencilla que no está escrita | Preguntas «¿por qué crees que…?» buscando pistas en el texto.`, `
    Lee un texto de media página con ritmo y buena entonación | Lectura cronometrada de un minuto y segunda lectura para mejorar.
    Localiza información concreta en un texto o en una tabla | Contestar cinco preguntas subrayando la respuesta.
    Distingue la idea principal de los detalles | Subrayar una idea por párrafo y escribirla al margen.
    Deduce información que el texto no dice directamente | Preguntas de por qué y para qué, justificando con el texto.
    Resume el texto en tres o cuatro líneas | Unir las ideas subrayadas con conectores.`);
  lcl('escrita', `
    Escribe palabras {LET} sin saltarse letras | Dictado de ocho palabras con dibujo, sonando cada letra.
    Escribe una frase separando bien las palabras | Contar las palabras con palmadas y poner una en cada hueco.
    Empieza la frase con mayúscula y la acaba con punto | Copiar y corregir tres frases con ayuda de una tarjeta.
    Escribe dos o tres frases sobre un dibujo | Responder por escrito a quién es, qué hace y dónde está.`, `
    Escribe oraciones completas con mayúscula y punto | Convertir notas sueltas en cuatro oraciones.
    Aplica una norma de ortografía: mb-mp, r-rr, c-z-qu o g-gu | Clasificar palabras y dictado corto de la norma elegida.
    Planifica un texto corto antes de escribirlo | Esquema de inicio, qué pasa y final con una frase en cada parte.
    Revisa su texto con una lista de comprobación | Repasar mayúsculas, puntos y palabras olvidadas, de uno en uno.`, `
    Organiza las ideas en un esquema antes de escribir | Lluvia de ideas y elegir tres para tres párrafos.
    Escribe un texto de dos o tres párrafos con orden | Una idea por párrafo, con conectores de apoyo.
    Aplica las normas de ortografía trabajadas (b-v, h, g-j, ll-y) | Dictado preparado de cuatro líneas y corrección propia.
    Corrige su texto: ortografía, puntos y repeticiones | Segunda versión usando una lista de comprobación.`);
  lcl('concordancia', `
    Hace coincidir el artículo con el nombre (el gato, las casas) | Unir tarjetas de artículos con dibujos.
    Distingue masculino y femenino, uno y varios | Cambiar frases: «el niño alto» por «las niñas altas».
    Corrige frases que suenan mal | Buscar el error en «los gato corre» y decirla bien.
    Ordena palabras para formar una frase | Tiras de papel con cuatro o cinco palabras.`, `
    Hace concordar artículo, sustantivo y adjetivo | Completar frases con la forma correcta.
    Reconoce el verbo y quién hace la acción | Preguntar «¿quién?» y «¿qué hace?» en seis oraciones.
    Cambia el verbo a ayer, hoy y mañana | Tabla de tres columnas con verbos frecuentes.`, `
    Separa sujeto y predicado en oraciones sencillas | Dividir ocho oraciones preguntando quién hace la acción.
    Hace concordar el verbo con su sujeto | Corregir oraciones con errores y explicar el cambio.
    Reconoce la clase de cada palabra en una oración | Etiquetar determinante, nombre, adjetivo y verbo.`);
  lcl('sistema', `
    Distingue letra, sílaba y palabra | Contar sílabas con palmadas y construir palabras con sílabas móviles.
    Separa las palabras de una frase | Poner una ficha por cada palabra que escucha y después escribirla.
    Une sonido y letra en las letras que confunde | Juego de «¿por cuál empieza?» con dibujos.`, `
    Separa palabras en sílabas y las clasifica por su número | Clasificar doce palabras en una tabla.
    Encuentra la sílaba que suena más fuerte | Decir la palabra llamándola y rodear la sílaba tónica.
    Distingue palabra, oración y párrafo en un texto | Contar y colorear cada uno en un texto corto.`, `
    Separa sujeto y predicado | Dividir oraciones sencillas y rodear el verbo.
    Reconoce las clases de palabras en un texto corto | Clasificar doce palabras del texto en una tabla.
    Construye oraciones con el orden correcto y las amplía | Partir de «sujeto y verbo» y añadir cómo, cuándo y dónde.`);
  lcl('puntuacion', `
    Pone punto al final y mayúscula al empezar | Corregir cuatro frases sin puntos ni mayúsculas.
    Usa mayúscula en nombres de personas y lugares | Escribir nombres de la clase y del pueblo.
    Reconoce y lee las preguntas y las exclamaciones | Leer la misma frase contando, preguntando y exclamando.
    Usa la coma para separar cosas de una lista | Escribir la lista de la compra en una frase.`, `
    Separa un texto en oraciones con punto y mayúscula | Texto sin puntos para leerlo en voz alta y colocarlos.
    Usa la coma en las enumeraciones | Completar frases con tres o cuatro elementos.
    Escribe bien los signos de pregunta y exclamación | Inventar preguntas sobre una imagen, abriendo y cerrando.
    Reconoce la raya y los dos puntos en un diálogo | Pasar dos viñetas de cómic a diálogo escrito.`, `
    Usa punto y seguido y punto y aparte | Repartir un texto en párrafos, uno por idea.
    Coloca las comas en enumeraciones y aclaraciones | Corregir seis oraciones y leerlas para comprobarlo.
    Escribe un diálogo con raya y dos puntos | Escribir una conversación corta entre dos personajes.`);
  lcl('acentuacion', `
    Encuentra la sílaba que suena más fuerte | Decir la palabra llamándola y dar una palmada más fuerte.
    Copia con su tilde las palabras que más usa | Tarjetas de palabras frecuentes: mamá, papá, también.`, `
    Encuentra la sílaba tónica | Clasificar diez palabras según dónde suena más fuerte.
    Distingue agudas, llanas y esdrújulas | Tabla de tres columnas con palabras conocidas.
    Pone tilde a las agudas acabadas en vocal, n o s | Dictado de diez palabras.`, `
    Distingue palabras agudas, llanas y esdrújulas | Clasificar doce palabras marcando la sílaba tónica.
    Aplica la norma de la tilde en agudas y esdrújulas | Poner las tildes que faltan en un texto corto.
    Aplica la norma de la tilde en las llanas | Parejas de palabras: con tilde y sin tilde, diciendo el porqué.
    Reconoce diptongo e hiato en palabras frecuentes | Separar en sílabas palabras como «tía» y «cielo».`);
  lcl('cohesion', `
    Ordena una historia con primero, después y al final | Tres o cuatro viñetas para ordenar y contar.
    Une dos frases con «y» o «porque» | Completar «Estoy contento porque…».
    Cuenta algo sin repetir todo el rato «y entonces» | Contar el fin de semana con tres tarjetas de apoyo.`, `
    Une oraciones con conectores de tiempo y de causa | Completar un texto con después, por eso, porque y al final.
    Evita repetir el nombre usando él, ella, lo o la | Reescribir un párrafo con el nombre repetido.
    Ordena un texto desordenado | Cinco tiras de papel con las partes de un texto.`, `
    Usa conectores variados (sin embargo, además, por último) | Completar un texto eligiendo el conector adecuado.
    Sustituye nombres repetidos por pronombres | Reescribir un párrafo y comparar las dos versiones.
    Mantiene el mismo tiempo verbal en todo el texto | Corregir un texto que mezcla pasado y presente.`);
  lcl('tipos', `
    Reconoce un cuento por su principio, qué pasa y su final | Escuchar o leer un cuento corto y dibujar las tres partes.
    Describe a una persona o un animal con tres detalles | Adivina quién es: cómo es, qué tiene y qué hace.
    Escribe una nota o una lista sencilla | Hacer una lista de clase o una nota para casa.
    Representa un diálogo corto | Dos muñecos se saludan y se preguntan algo.`, `
    Distingue si un texto cuenta, describe o es un diálogo | Clasificar seis textos cortos.
    Describe a una persona o un lugar con orden | Guion: cómo es por fuera, cómo se comporta y qué me gusta.
    Escribe una narración corta con inicio, nudo y final | Tres viñetas y dos frases para cada una.
    Sigue y escribe instrucciones paso a paso | Escribir una receta o las reglas de un juego.`, `
    Reconoce el tipo de texto y para qué sirve | Comparar una noticia, un cuento y unas instrucciones.
    Escribe una descripción ordenada y con detalles | Esquema con tres apartados y dos adjetivos en cada uno.
    Escribe un texto que explica algo, con introducción y cierre | Explicar un tema conocido en tres párrafos.
    Da su opinión con dos razones | «Creo que… porque… y además…».`);
  lcl('oral', `
    Respeta el turno y mira a quien habla | Conversación con un objeto que da la palabra.
    Saluda, pide y da las gracias con frases completas | Teatrillo de la tienda o del recreo.
    Pregunta y contesta sobre algo conocido | Entrevista por parejas con tres preguntas.`, `
    Participa en una conversación sin cambiar de tema | Tertulia de cinco minutos con una pregunta de partida.
    Escucha y repite con sus palabras lo que ha dicho otro | «Tú has dicho que…» antes de responder.
    Da su opinión con respeto y una razón | «Yo creo que… porque…» sobre un tema del cole.`, `
    Participa en un debate corto respetando los turnos | Dos posturas, un minuto cada una y una conclusión.
    Escucha y responde a lo que ha dicho el otro | Repetir la idea del compañero antes de dar la suya.
    Adapta la forma de hablar a la persona y al momento | Representar la misma petición a un amigo y a Dirección.`);
  lcl('comprension_oral', `
    Sigue órdenes de dos pasos | Juego de «Simón dice» con dos acciones seguidas.
    Dice de quién y de qué habla lo que ha escuchado | Audio o cuento de un minuto y tres preguntas.
    Recuerda el orden de lo que ha escuchado | Ordenar tres dibujos después de escuchar.`, `
    Dice la idea principal de lo que ha escuchado | Audio de dos minutos y elegir el mejor título.
    Recoge datos concretos de un audio | Completar una ficha con quién, dónde y cuándo.
    Sigue instrucciones de tres o cuatro pasos | Dictado de dibujo en cuadrícula.`, `
    Toma notas sencillas de lo que escucha | Apuntar cinco palabras clave y reconstruir el mensaje.
    Separa lo importante de los detalles | Escuchar dos veces y resumir en dos frases.
    Deduce la intención de quien habla | Decidir si informa, convence o bromea y por qué.`);
  lcl('produccion_oral', `
    Pronuncia con claridad las palabras que le cuestan | Trabalenguas cortos y lectura de palabras en voz alta.
    Cuenta algo que le ha pasado en orden | Tres tarjetas: primero, después y al final.
    Describe un dibujo con frases completas | Decir quién hay, qué hace y dónde está.`, `
    Cuenta una historia corta con orden y buen volumen | Contar un cuento conocido con cuatro viñetas.
    Expone un tema durante un minuto | Guion con tres palabras clave y ensayo.
    Usa la entonación de preguntas y exclamaciones | Leer diálogos por parejas, poniendo voz.`, `
    Expone un tema durante dos minutos con guion | Esquema de introducción, dos ideas y cierre.
    Mira al público, vocaliza y controla el volumen | Ensayo grabado y elegir una cosa que mejorar.
    Responde a preguntas sobre lo que ha expuesto | Turno de dos preguntas de los compañeros.`);
  lcl('modalidad', `
    Distingue si una frase cuenta, pregunta o exclama | Levantar la tarjeta del signo al escuchar cada frase.
    Cambia una frase a pregunta | Transformar cinco frases, primero hablando y después por escrito.
    Expresa una orden o un deseo con educación | Decir «por favor» y «me gustaría» en situaciones del cole.`, `
    Distingue frases que informan, preguntan, exclaman o mandan | Clasificar ocho frases.
    Transforma una oración afirmativa en negativa e interrogativa | Tabla con las tres formas de seis frases.`, `
    Reconoce la modalidad de una oración | Clasificar diez oraciones y explicar la intención.
    Expresa lo mismo con distinta intención | Escribir una petición como orden, pregunta y deseo.`);
  lcl('literatura', `
    Dice quién sale y dónde pasa el cuento | Cuento corto y ficha con personaje y lugar.
    Recita una rima o adivinanza corta | Aprenderla con gestos, frase a frase.
    Inventa otro final para un cuento | Dibujarlo y contarlo con dos frases.
    Dice si le ha gustado y por qué | Poner caras al libro y completar «Me ha gustado porque…».`, `
    Reconoce personajes, lugar y problema de un cuento | Mapa del cuento con cuatro casillas.
    Lee en voz alta un fragmento dando expresión | Teatro leído repartiendo los personajes.
    Reconoce la rima y las comparaciones | Subrayar las palabras que riman en un poema corto.
    Inventa un cuento o poema corto siguiendo un modelo | Cambiar el personaje y el lugar de un texto conocido.`, `
    Reconoce tema, personajes y argumento | Ficha de lectura de un capítulo corto.
    Distingue narración, poesía y teatro | Comparar tres textos breves y decir en qué se nota.
    Reconoce comparaciones, metáforas y personificaciones | Buscar una de cada en un poema.
    Escribe un texto literario corto a partir de un modelo | Cambiar el punto de vista o el final.`);
  lcl('informacion', `
    Busca un dato en un libro o un cartel | Encontrar tres datos en un cartel del cole.
    Distingue una historia inventada de una información | Comparar un cuento y una ficha de animales.`, `
    Busca información en un texto, un índice o una web guiada | Contestar tres preguntas y decir dónde lo ha encontrado.
    Recoge la información con sus palabras | Completar una ficha sin copiar frases enteras.`, `
    Busca y compara información en dos fuentes | Tabla con lo que dice cada una.
    Distingue información fiable de la que no lo es | Mirar quién lo dice, cuándo y para qué.
    Cita de dónde ha sacado la información | Escribir título y autor al final del trabajo.`);
  lcl('diccionario', `
    Ordena palabras por el abecedario | Ordenar cinco tarjetas mirando la primera letra.
    Encuentra una palabra en un diccionario de imágenes | Buscar tres palabras y copiarlas.`, `
    Ordena palabras por la primera y la segunda letra | Ordenar diez tarjetas.
    Busca una palabra y entiende su significado | Buscar cuatro palabras de la lectura y decirlas con sus palabras.`, `
    Busca con rapidez una palabra en el diccionario | Reto de cinco palabras, en papel y en digital.
    Elige el significado que encaja en la frase | Palabras con varios significados dentro de oraciones.`);
  lcl('lenguas', `
    Cuenta qué lenguas se hablan en su casa y en su clase | Mural de saludos en distintas lenguas.
    Reconoce palabras propias de Andalucía | Lista de palabras de casa y su significado.
    Habla de los demás con respeto | Cambiar frases que molestan por frases amables.`, `
    Conoce las lenguas de su clase y de su entorno | Mapa con las lenguas de las familias.
    Reconoce rasgos del habla andaluza y los valora | Escuchar una canción o un cuento andaluz y comentarlo.
    Usa un lenguaje respetuoso que incluye a todos | Reescribir frases con prejuicios.`, `
    Sitúa las lenguas de España y de su entorno | Mapa lingüístico con un ejemplo de cada una.
    Reconoce y valora el habla andaluza | Comparar palabras y expresiones de distintas zonas.
    Detecta prejuicios en lo que se dice y los corrige | Analizar tres frases o anuncios.`);

  // ═══ MATEMÁTICAS ═══
  mat('conteo', `
    Cuenta objetos hasta el {N} sin saltarse ninguno | Contar moviendo cada objeto y escribir el número.
    Cuenta hacia delante y hacia atrás desde cualquier número | Saltos en la recta numérica o en el panel.
    Cuenta agrupando de diez en diez | Hacer paquetes de diez palillos y contar los sueltos.
    Cuenta de dos en dos y de cinco en cinco | Colorear los saltos en la tabla del 100.`, `
    Cuenta de diez en diez y de cien en cien hasta el {N} | Series en la recta numérica, hacia delante y hacia atrás.
    Cuenta cantidades grandes haciendo grupos | Agrupar en centenas, decenas y unidades con material.
    Continúa series y encuentra el número que falta | Seis series con un hueco.`, `
    Cuenta de mil en mil y de diez mil en diez mil | Series en la recta numérica hasta el {N}.
    Cuenta combinaciones con una tabla o un árbol | Tres camisetas y dos pantalones: todas las formas de vestirse.`);
  mat('numeros', `
    Lee y escribe números hasta el {N} | Dictado de números y unir cada número con su nombre.
    Dice cuántas decenas y unidades tiene un número | Regletas o palillos: decenas en rojo y unidades en azul.
    Descompone un número (34 = 30 + 4) | Tarjetas superpuestas y completar seis descomposiciones.
    Coloca números en la recta y dice el anterior y el posterior | Recta con huecos para completar.`, `
    Lee y escribe números hasta el {N} | Dictado de ocho números, con y sin ceros en medio.
    Dice el valor de cada cifra (unidades, decenas, centenas y millares) | Tabla de posición con los colores del cole.
    Descompone números de varias formas | 2.345 = 2.000 + 300 + 40 + 5 y con material.
    Coloca números en la recta y dice el anterior y el posterior | Recta con números redondos como apoyo.`, `
    Lee y escribe números hasta el {N} | Dictado de ocho números, con ceros intermedios.
    Dice el valor de cada cifra según su posición | Tabla de posición y pregunta «¿cuánto vale el 7?».
    Descompone números grandes en sumas | Completar descomposiciones y volver a componer.
    Redondea al millar o a la centena más cercana | Situar el número en la recta y elegir el más cercano.`);
  mat('decimales', `
    Reparte una unidad en partes iguales | Partir una tira de papel en dos y en cuatro partes.`, `
    Lee precios con euros y céntimos | Etiquetas de una tienda de clase.
    Entiende la décima como una parte de diez | Colorear décimas en una tira partida en diez.`, `
    Lee y escribe números con décimas y centésimas | Precios y medidas reales en la tabla de posición.
    Compara y ordena números decimales | Colocar seis decimales en la recta.
    Suma y resta decimales colocando bien la coma | Tique de la compra con cuatro productos.
    Multiplica y divide decimales por 10 y por 100 | Mover las cifras en la tabla de posición.`);
  mat('fracciones', `
    Reparte en partes iguales y reconoce la mitad | Doblar papel y repartir fichas entre dos.
    Reconoce un cuarto y tres cuartos en dibujos | Colorear pizzas partidas en cuatro.`, `
    Reconoce y escribe la fracción de un dibujo | Colorear y escribir numerador y denominador.
    Representa medios, tercios y cuartos | Tiras de papel dobladas en partes iguales.
    Compara fracciones con el mismo denominador | Poner las tiras juntas y usar mayor y menor.
    Calcula la mitad, el tercio y el cuarto de una cantidad | Repartir 12 o 24 fichas en grupos iguales.`, `
    Representa y lee fracciones | Dibujar y colocar en la recta seis fracciones.
    Reconoce fracciones equivalentes | Comparar tiras: un medio, dos cuartos y cuatro octavos.
    Calcula la fracción de una cantidad | Dividir entre el de abajo y multiplicar por el de arriba.
    Suma y resta fracciones con el mismo denominador | Con dibujo primero y después sin él.`);
  mat('porcentajes', `
    Reconoce la mitad de una cantidad | Repartir fichas en dos grupos iguales.`, `
    Relaciona la mitad con un medio y la cuarta parte con un cuarto | Colorear cuadrículas.`, `
    Entiende el 50 %, el 25 % y el 10 % con un dibujo | Colorear una cuadrícula de cien casillas.
    Calcula el 10 %, el 25 % y el 50 % de una cantidad | Dividir entre 10, entre 4 y entre 2.
    Resuelve una rebaja sencilla | Folleto de ofertas: precio, descuento y precio final.
    Resuelve una proporción sencilla con tabla | Si 2 cuestan 3 €, ¿cuánto cuestan 4, 6 y 10?`);
  mat('ordinales', `
    Ordena del primero al décimo | Fila de juguetes: ¿quién va el tercero?
    Lee y escribe los ordinales con su símbolo (1.º, 2.º, 3.º) | Unir símbolo y palabra, y colorear según la orden.
    Usa los ordinales en situaciones reales | Plantas del cole, días de la semana y puestos de una carrera.`, `
    Lee y escribe ordinales hasta el 20.º | Unir símbolo y palabra y completar una clasificación.
    Usa ordinales mayores en situaciones reales | Pisos de un edificio, puestos y páginas.`, `
    Lee y escribe ordinales y los usa en contexto | Siglos, pisos y clasificaciones deportivas.`);
  mat('romanos', `
    Reconoce números romanos del I al X | Reloj con números romanos.`, `
    Lee y escribe números romanos con I, V y X | Unir cada número con su romano y mirar un reloj.
    Lee romanos con L y C | Siglos y monumentos andaluces.`, `
    Lee y escribe números romanos hasta M | Fechas de monumentos y siglos.
    Aplica las reglas de sumar y restar letras | Corregir seis números mal escritos.`);
  mat('comparar', `
    Dice qué número es mayor y cuál es menor hasta el {N} | Comparar dos montones con regletas o palillos.
    Ordena tres o cuatro números de menor a mayor | Tarjetas para colocar en una cuerda.
    Usa los signos < y > | La boca del cocodrilo se come el número mayor.`, `
    Compara números hasta el {N} mirando las cifras de izquierda a derecha | Tabla de posición y signos < y >.
    Ordena cinco números de menor a mayor y de mayor a menor | Tarjetas en la recta numérica.
    Encuentra un número que esté entre otros dos | Juego de «¿en qué número pienso?».`, `
    Compara y ordena números grandes | Poblaciones o precios en la tabla de posición.
    Compara y ordena decimales y fracciones sencillas | Colocarlos en la misma recta.
    Encuentra un número entre otros dos | Completar 3,4 < … < 3,5.`);
  mat('mental', `
    Sabe las parejas que suman 10 | Regletas o dedos: 7 y 3, 6 y 4, 8 y 2.
    Suma y resta 1, 2 y 10 de cabeza | Tarjetas rápidas con la recta delante.
    Calcula dobles hasta el 10 | Dominó de dobles.
    Suma buscando el 10 (8 + 5 = 8 + 2 + 3) | Dos filas de diez casillas y fichas.`, `
    Suma y resta decenas y centenas de cabeza | Tarjetas rápidas: 340 + 20, 500 − 100.
    Suma 9 y 99 con truco | Sumar 10 o 100 y quitar 1.
    Calcula dobles y mitades | Juego de parejas con números pares.
    Multiplica por 10 y por 100 | Tabla de posición y cinco cálculos seguidos.`, `
    Multiplica y divide por 10, 100 y 1.000 | Diez cálculos rápidos con tabla de posición.
    Suma y resta descomponiendo | 348 + 52 = 348 + 50 + 2.
    Multiplica descomponiendo | 6 × 24 = 6 × 20 + 6 × 4.
    Estima el resultado antes de calcular | Redondear y comprobar después.`);
  mat('operaciones', `
    Suma con material y con dibujo | Juntar regletas o fichas y escribir la suma.
    Resta quitando con material | Quitar fichas, tachar dibujos y escribir la resta.
    Coloca bien unidades y decenas y suma {LL} | Cuatro sumas en cuadrícula con U en azul y D en rojo.
    Coloca bien unidades y decenas y resta {LL} | Cuatro restas en cuadrícula, comprobando con fichas.`, `
    Suma con llevadas de dos y tres cifras | Cuatro sumas en cuadrícula, marcando la que se lleva.
    Resta con llevadas: las unidades le piden una al vecino | Cuatro restas con material y después sin él.
    Multiplica por una cifra | Cuatro multiplicaciones con la tabla delante.
    Divide entre una cifra repartiendo | Repartir fichas y escribir la división.`, `
    Suma y resta números grandes con llevadas | Cuatro operaciones colocadas en cuadrícula y con la prueba.
    Multiplica por dos cifras | Tres multiplicaciones dejando bien el hueco.
    Divide entre una cifra y hace la prueba | Tres divisiones: divisor por cociente más resto.
    Divide entre dos cifras con una tabla de apoyo | Escribir antes la tabla del divisor.
    Respeta el orden: paréntesis, multiplicar y sumar | Seis operaciones combinadas cortas.`);
  mat('tablas', `
    Entiende multiplicar como sumar varias veces lo mismo | Grupos de fichas: 3 grupos de 2.
    Practica las tablas del 2, del 5 y del 10 | Saltos en la recta y canción de la tabla.`, `
    Practica las tablas del 2, del 5 y del 10 | Tarjetas rápidas y bingo de tablas.
    Practica las tablas del 3 y del 4 | Construir con filas de fichas y completar huecos.
    Practica las tablas del 6 y del 7 | Apoyarse en las que ya sabe: 6 × 7 es 5 × 7 y 7 más.
    Practica las tablas del 8 y del 9 | Truco de los dedos para el 9 y dobles para el 8.`, `
    Repasa las tablas que aún no tiene automáticas | Marcar las que falla y practicar solo cinco.
    Usa las tablas para dividir | Parejas: 6 × 7 = 42 y 42 : 7 = 6.`);
  mat('problemas', `
    Cuenta con sus palabras de qué va el problema | Representarlo con muñecos o dibujos antes de calcular.
    Rodea los datos y subraya la pregunta | Tres problemas de una operación con números pequeños.
    Decide si hay que sumar o restar | Clasificar seis problemas sin resolverlos.
    Resuelve un problema y contesta con una frase | Datos, dibujo, operación y respuesta.`, `
    Saca los datos y la pregunta | Subrayar con dos colores en tres problemas.
    Decide qué operación necesita y explica por qué | Clasificar ocho problemas: sumar, restar, multiplicar o repartir.
    Resuelve problemas de una operación paso a paso | Datos, dibujo, operación y solución.
    Resuelve problemas de dos operaciones | Contestar primero a la pregunta escondida.`, `
    Hace un esquema o dibujo del problema | Tres problemas, solo el planteamiento.
    Resuelve problemas de dos operaciones por pasos | Escribir qué calcula en cada paso.
    Comprueba si el resultado tiene sentido | Estimar antes y comparar al terminar.
    Descarta datos que sobran | Tabla o folleto real con más datos de los necesarios.`);
  mat('inventar', `
    Inventa un problema de sumar con un dibujo | Contarlo en voz alta y resolverlo entre todos.
    Inventa un problema de restar | Partir de una operación: 8 − 3.`, `
    Inventa un problema a partir de una operación | Dar 24 : 6 y escribir una historia que encaje.
    Escribe la pregunta que falta | Cuatro enunciados sin pregunta.
    Usa una tabla para organizar los datos | Pasar un problema a tabla antes de calcular.`, `
    Inventa un problema de dos pasos con datos reales | Usar un folleto o un horario.
    Representa el problema con tabla, dibujo o gráfica | Elegir la forma que más ayuda y explicarla.`);
  mat('relaciones', `
    Cambia diez unidades por una decena | Cajero con fichas azules y rojas.
    Usa decenas y unidades para sumar y restar | 23 + 10 y 23 + 1 con regletas.
    Comprueba una resta con una suma | Tríos de números: 3, 5 y 8.`, `
    Cambia unidades, decenas y centenas | Cajero con fichas de colores: diez por una.
    Usa el valor de las cifras para calcular | 456 + 100, 456 + 10 y 456 + 1.
    Relaciona sumar con restar y multiplicar con dividir | Familias de operaciones con los mismos tres números.`, `
    Usa el valor de las cifras para calcular con rapidez | Sumar y restar 10, 100 y 1.000 a un número.
    Relaciona multiplicar y dividir para comprobar | Hacer la prueba de cuatro divisiones.
    Encuentra múltiplos y divisores sencillos | Tabla del 100: colorear múltiplos de 2, 3 y 5.`);
  mat('divisibilidad', `
    Reconoce números pares e impares | Hacer parejas con fichas y ver si sobra una.`, `
    Reconoce números pares e impares | Mirar la última cifra y comprobar con fichas.
    Encuentra múltiplos con las tablas | Colorear los múltiplos del 3 en la tabla del 100.`, `
    Calcula los primeros múltiplos de un número | Series en la recta y en la tabla del 100.
    Encuentra los divisores de un número | Formar todos los rectángulos posibles con 12 o 18 fichas.
    Usa los criterios de divisibilidad del 2, del 3 y del 5 | Clasificar doce números.
    Reconoce números primos pequeños | Tachar múltiplos en la tabla hasta el 50.`);
  mat('igualdad', `
    Entiende que = significa «vale lo mismo» | Balanza con regletas: 5 + 2 y 7.
    Decide si dos operaciones valen igual y pone = o ≠ | 4 + 3 y 5 + 2; 6 + 1 y 5 + 1.
    Completa el número que falta (5 + __ = 8) | Con fichas y después sin ellas.`, `
    Decide si dos expresiones valen lo mismo y pone = o ≠ | Comparar 3 × 4 y 10 + 2.
    Completa el número que falta en una igualdad | Balanza: 25 + __ = 40 y 6 × __ = 30.`, `
    Completa igualdades con operaciones a los dos lados | 12 + 8 = 4 × __.
    Encuentra el dato desconocido usando la operación contraria | __ : 5 = 9 y comprobar.`);
  mat('patrones', `
    Continúa una serie de colores o formas | Collares de dos y tres colores.
    Continúa una serie de números (2, 4, 6…) | Saltos en la recta y completar huecos.
    Explica qué se repite en la serie | Inventar una serie para un compañero.`, `
    Encuentra la regla de una serie y la continúa | Series que suman o restan siempre lo mismo.
    Encuentra el error en una serie | Cuatro series con un número equivocado.
    Crea una serie y explica su regla | Intercambiarla con un compañero.`, `
    Encuentra la regla de series con dos pasos | Por 2 y más 1: 1, 3, 7, 15…
    Continúa patrones con dibujos y los pasa a tabla | Figuras con palillos: cuántos hacen falta para la número 10.`);
  mat('algoritmos', `
    Sigue instrucciones paso a paso | Camino en cuadrícula con flechas.
    Da instrucciones para llegar a un sitio | Guiar a un compañero: adelante, gira, para.`, `
    Sigue y corrige una lista de instrucciones | Camino en cuadrícula con un paso equivocado.
    Repite pasos con un bucle | Sustituir cuatro flechas iguales por «repite 4».`, `
    Ordena los pasos de un proceso | Escribir cómo se hace una resta con llevadas.
    Crea y mejora un programa sencillo por bloques | Dibujar un cuadrado con «repite 4».`);
  mat('euros', `
    Reconoce las monedas y los billetes pequeños | Clasificar monedas de mentira.
    Paga un precio exacto | Tienda de clase con precios hasta 10 €.
    Sabe si tiene dinero suficiente | Comparar lo que tengo con lo que vale.`, `
    Paga cantidades con distintas monedas y billetes | Tienda de clase con precios en euros y céntimos.
    Calcula la vuelta | Pagar con 10 y con 20 €.
    Organiza un gasto sencillo | Con 20 € preparar una merienda y ver si sobra.`, `
    Calcula gastos y vueltas con decimales | Tique con cuatro productos y pago con 50 €.
    Compara precios y elige el mejor | Dos tamaños del mismo producto.
    Prepara un presupuesto sencillo | Excursión: ingresos, gastos y ahorro.`);
  mat('medida', `
    Compara objetos: más largo, más pesado, cabe más | Ordenar tres objetos y comprobarlo.
    Mide con palmos, pasos o clips | Medir la mesa y comparar resultados.
    Mide con la regla empezando en el 0 | Medir cinco objetos en centímetros.`, `
    Elige la unidad adecuada para medir | Metro, centímetro, kilo, gramo o litro: clasificar.
    Mide longitudes con regla y cinta métrica | Medir seis cosas de la clase y apuntarlo.
    Pesa y mide capacidades con instrumentos | Balanza y vasos medidores.
    Cambia metros a centímetros y kilos a gramos | Parejas de tarjetas iguales.`, `
    Elige la unidad y el instrumento adecuados | Clasificar doce situaciones reales.
    Cambia de unidad con la escalera | Longitud, masa y capacidad: seis cambios.
    Suma medidas pasándolas antes a la misma unidad | Tres problemas reales.
    Mide ángulos y reconoce recto, agudo y obtuso | Transportador y esquina de un folio.`);
  mat('tiempo', `
    Dice los días de la semana y los meses en orden | Calendario de clase: ayer, hoy y mañana.
    Lee las horas en punto y las medias | Reloj con agujas móviles.
    Ordena lo que hace en el día | Cuatro dibujos: mañana, mediodía, tarde y noche.`, `
    Lee la hora: en punto, y cuarto, y media y menos cuarto | Reloj de agujas y digital emparejados.
    Lee la hora de cinco en cinco minutos | Diez relojes para completar.
    Calcula cuánto dura algo | Del recreo a la salida, con la recta del tiempo.`, `
    Pasa de horas a minutos y de minutos a segundos | Parejas de tarjetas y cinco cambios.
    Calcula duraciones y horarios | Horario de autobús o de tele: cuatro preguntas.`);
  mat('estimar', `
    Dice a ojo si hay más o menos de 10 | Bote con objetos: estimar y contar después.
    Estima y comprueba | «Creo que hay…» y «hay…» en una tabla de dos columnas.
    Elige la cantidad que tiene sentido | ¿Cuántos niños hay en clase: 2, 20 o 200?`, `
    Redondea a la decena y a la centena | Recta numérica: ¿de cuál está más cerca?
    Estima el resultado de una suma o una resta | Redondear, calcular y comparar.
    Estima medidas de objetos cercanos | Decir cuánto mide o pesa y comprobarlo.`, `
    Redondea números grandes y decimales | Elegir a qué orden conviene redondear.
    Estima el resultado antes de operar | Cuatro operaciones: estimación y cálculo exacto.
    Estima longitudes, superficies y ángulos | Comparar con un modelo conocido y comprobar.`);
  mat('figuras', `
    Reconoce círculo, cuadrado, triángulo y rectángulo | Caza de figuras por la clase.
    Cuenta lados y vértices | Construir con palillos y plastilina.
    Reconoce cubo, esfera y cilindro en objetos | Clasificar cajas, pelotas y botes.
    Compone figuras con otras figuras | Tangram sencillo con modelo.`, `
    Clasifica polígonos por sus lados | Ordenar tarjetas: triángulos, cuadriláteros, pentágonos.
    Reconoce caras, aristas y vértices | Construir un cubo con palillos y contar.
    Dibuja figuras con regla | Copiar tres figuras en cuadrícula.
    Distingue prismas, pirámides y cuerpos redondos | Clasificar envases.`, `
    Clasifica triángulos y cuadriláteros | Medir lados y ángulos de seis figuras.
    Reconoce radio, diámetro y centro | Dibujar círculos con compás.
    Relaciona un cuerpo con su desarrollo plano | Desmontar una caja y volver a montarla.`);
  mat('perimetro', `
    Recorre y cuenta el borde de una figura | Rodear con un cordón y contar cuadritos.`, `
    Calcula el perímetro sumando los lados | Medir y sumar cuatro figuras.
    Resuelve un problema de perímetro | Poner una valla a un huerto dibujado.
    Cuenta cuadraditos para saber la superficie | Figuras en cuadrícula.`, `
    Calcula perímetros de figuras | Cuatro figuras y una con lados que faltan.
    Calcula el área del cuadrado y del rectángulo | Contar cuadraditos y descubrir base por altura.
    Calcula el área del triángulo | Cortar un rectángulo por la diagonal.
    Distingue perímetro y área en un problema | ¿Valla o césped? Elegir y calcular.`);
  mat('posicion', `
    Usa arriba, abajo, dentro, fuera, delante y detrás | Colocar un muñeco siguiendo órdenes.
    Distingue derecha e izquierda | Circuito en el patio y dictado en cuadrícula.
    Sigue un camino en un plano sencillo | Plano de la clase con flechas.`, `
    Describe un recorrido con giros | Guiar a un compañero por el plano del cole.
    Sitúa puntos en una cuadrícula | Juego de los barcos con letras y números.
    Distingue rectas paralelas y perpendiculares | Buscarlas en la clase y dibujarlas.`, `
    Sitúa puntos con coordenadas | Dibujar una figura uniendo ocho puntos.
    Interpreta un plano o un mapa con escala sencilla | Plano de Santa Fe: calcular dos distancias.`);
  mat('simetria', `
    Reconoce si una figura tiene dos mitades iguales | Doblar papel y pintar mariposas.
    Completa la otra mitad de un dibujo | Cuadrícula con eje marcado.`, `
    Completa una figura simétrica | Cuadrícula con eje vertical y horizontal.
    Mueve una figura sin girarla | Trasladar cuatro cuadritos a la derecha.`, `
    Dibuja la figura simétrica y la trasladada | Cuadrícula con coordenadas.
    Reconoce giros de media vuelta y cuarto de vuelta | Papel transparente y comprobación.
    Amplía o reduce un dibujo con cuadrícula | Pasar a cuadrícula del doble.`);
  mat('datos', `
    Recoge datos con palitos | Encuesta de la fruta favorita.
    Lee una gráfica de barras sencilla | ¿Cuál tiene más? ¿Y menos? ¿Cuántos hay?
    Completa una gráfica coloreando | Una casilla por cada voto.`, `
    Pasa datos a una tabla | Encuesta de clase y recuento.
    Lee y compara datos de una gráfica de barras | Cinco preguntas sobre una gráfica.
    Dibuja una gráfica de barras | Ejes, título y barras con los datos de la encuesta.
    Encuentra la moda | Decir qué dato se repite más.`, `
    Interpreta gráficas de barras, líneas y sectores | Cinco preguntas sobre una gráfica real.
    Calcula la media de varios datos | Sumar y repartir con cinco números.
    Encuentra la moda y el dato mayor y menor | Notas o temperaturas de una semana.
    Elige y dibuja la gráfica adecuada | Datos de clase a gráfica.`);
  mat('azar', `
    Distingue seguro, posible e imposible | Clasificar seis frases de la vida diaria.
    Dice qué es más fácil que salga | Bolsa con cinco bolas rojas y una azul.`, `
    Distingue seguro, posible e imposible | Inventar un ejemplo de cada uno.
    Compara qué suceso es más probable | Ruletas y bolsas con colores.`, `
    Ordena sucesos de menos a más probable | Recta del 0 al 1 con tarjetas.
    Calcula una probabilidad sencilla | Casos que valen entre casos que hay, con dado y bolsa.`);
  mat('actitud', `
    Intenta la tarea antes de pedir ayuda | Semáforo: verde puedo, amarillo dudo y rojo necesito ayuda.
    Acepta el error y vuelve a intentarlo | Encontrar y arreglar un error sin borrarlo.
    Dice qué le ha costado y qué le ha salido bien | Termómetro al final de la sesión.`, `
    Se mantiene en la tarea aunque le cueste | Dividir la tarea en tres pasos y marcar cada uno.
    Encuentra su error y lo corrige | Revisar dos operaciones propias y explicar el fallo.
    Dice qué estrategia le ha servido | Completar «Me ha ayudado…».`, `
    Elige una estrategia y cambia si no funciona | Anotar el primer plan y el segundo.
    Revisa su trabajo antes de entregarlo | Lista de comprobación de tres puntos.
    Reconoce su avance | Comparar un ejercicio de hoy con uno de hace un mes.`);
  mat('equipo', `
    Comparte el material y respeta el turno | Juego de mesa de cálculo por parejas.
    Explica a un compañero cómo lo ha hecho | Uno resuelve y el otro lo cuenta.`, `
    Cumple su papel en una tarea de grupo | Reto por parejas: uno lee y otro calcula, y cambian.
    Escucha otra forma de resolverlo | Comparar dos maneras de hacer el mismo cálculo.`, `
    Reparte las tareas y cumple la suya | Reto de grupo con lector, calculador y comprobador.
    Explica su razonamiento y escucha el de otros | Defender una solución con un dibujo.`);

  // ═══ Qué categoría corresponde a cada saber ═══
  // Lengua: por código oficial; si no hay código reconocible, por el texto.
  const COD_LCL = {
    'B.1.1': 'oral', 'B.1': 'oral', 'B.2.1': 'tipos', 'B.2.2': 'cohesion', 'B.2.3': 'tipos', 'B.2': 'tipos', 'B.3.1': 'oral', 'B.3.2': 'comprension_oral', 'B.3.3': 'produccion_oral',
    'B.3.4': 'lectora', 'B.3.5': 'escrita', 'B.3.6': 'informacion', 'D.1': 'concordancia', 'D.2': 'sistema', 'D.3': 'vocabulario', 'D.4': 'modalidad', 'D.5': 'cohesion'
  };
  const COD_LCL_CICLO = { 1: { 'D.6': 'puntuacion' }, 2: { 'D.6': 'puntuacion', 'D.7': 'diccionario' }, 3: { 'D.6': 'acentuacion', 'D.7': 'puntuacion', 'D.8': 'diccionario' } };
  const TXT_LCL = [
    ['acentuacion', /acentuaci|tilde/], ['diccionario', /diccionario/], ['comprension_oral', /comprension oral|escucha/], ['produccion_oral', /produccion oral|expresion oral|prosodia|contar lo que/],
    ['lectora', /comprension lectora|comprension literal|lectura en voz alta|fluidez|velocidad lectora|lectur[ao].*(texto|comprens)/], ['informacion', /alfabetizacion mediatica|informacional|busqueda/],
    ['escrita', /produccion escrita|expresion escrita|escritura|ortograf|caligraf|dictado|codigo escrito/], ['puntuacion', /puntuacion|mayuscula/], ['vocabulario', /vocabulario|lexic|sinonim|antonim|familias de palabras/],
    ['oral', /interaccion oral|acto comunicativo|hecho comunicativo|cortesia/], ['cohesion', /coherencia|cohesion|conector/], ['tipos', /tipologia|generos discursivos|narraci|descripci/],
    ['literatura', /literari|lectura expresiva|cuento|poe(ma|sia)|teatro|dramatiz|biblioteca|lector/], ['modalidad', /modalidad|intencion comunicativa|interrogativ/], ['lenguas', /biografia|modalidad linguistica|andaluz|prejuicio|diversidad|discriminator/],
    ['concordancia', /concordancia|genero y numero|sujeto|generalizaciones|conclusiones propias/], ['sistema', /silaba|unidades basicas|lengua como sistema|lengua oral y (la )?lengua escrita|sonidos/]
  ];
  const TXT_MAT = [
    ['problemas', /elementos de un problema|fases (de|para)/], ['numeros', /valor posicional/], ['operaciones', /^(sumas?|restas?|multiplicacion|division) /],
    ['comparar', /mayor que|menor que/], ['medida', /estimacion(es)? de (medidas|longitudes)|medidas de la misma/],
    ['romanos', /romanos/], ['ordinales', /ordinales/], ['porcentajes', /porcentaje|proporcional/], ['divisibilidad', /multiplos|divisores|divisibilidad|primos/],
    ['simetria', /simetr|traslacion|giros|transformadas|semejan/], ['perimetro', /perimetro|area de|areas |superficies? (de )?(figuras|planas)/], ['figuras', /geometric|figuras|poligono|circulo|circunferencia/],
    ['posicion', /posicion(es)? relativa|itinerario|planos|coordenadas|desplazamiento|movimientos en relacion|posiciones y movimientos|en el espacio/],
    ['euros', /euro|monedas|billetes|sistema monetario|dinero|ahorro|consumo|financier/], ['tiempo', /tiempo|reloj|calendario|horas/],
    ['igualdad', /igualdad|signos y( entre|$)/], ['comparar', /signos? (y )?para|mayor que|menor que|comparacion y ordenacion|ordenacion y comparacion|ordenar numeros/],
    ['azar', /probab|azar|incertidumbre|sucesos/], ['datos', /graficos? estadistic|datos|encuesta|frecuencia|la moda|media y|estadistic|inferencia/],
    ['patrones', /patron|series|regularidades/], ['algoritmos', /algoritmo|bucle|instrucciones|bloques|robotic|computacional|tecnologic/],
    ['tablas', /tablas de multiplicar/], ['mental', /calculo mental|dobles|mitades/],
    ['estimar', /^(mat [a-f0-9 ]*)?estimaci|estimar|aproximaci|orden de magnitud|tantear/], ['inventar', /modelizacion|modelo matematico|invenc|inventar|creacion de problemas/],
    ['problemas', /problema|resolucion|enunciado|conjetura|investigacion/], ['medida', /medid|medir|medicion|magnitud|longitud|masa|capacidad|unidades convencionales|angulos|sistema metrico|instrumentos/],
    ['decimales', /^(?!.*base diez).*decimales/], ['relaciones', /base diez|relaciones? (entre|que)|operacion(es)? inversa|inversas/], ['conteo', /conteo|recuento|utilidad de los numeros|contar/],
    ['numeros', /numeracion|valor posicional|lectura y escritura de numeros|lectura escritura|descomposicion|representacion de una misma cantidad|unidades decenas/], ['fracciones', /fraccion/],
    ['operaciones', /suma|resta|multiplic|divisi|operaciones|calculo/],
    ['equipo', /equipo|cooperativ|respeto|inclus|participacion|reparto|contribucion|empatia|demas/], ['actitud', /emocion|frustracion|autonomia|autoconfianza|perseverancia|curiosidad|iniciativa|error|autoconcepto|flexibilidad/],
    ['numeros', /numero|cantidad/]
  ];
  const BLOQUE_MAT = { A: 'operaciones', B: 'medida', C: 'figuras', D: 'patrones', E: 'datos', F: 'actitud' };
  const plano = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  function categoria(area, saber, ciclo) {
    const m = /^\s*(?:LCL|MAT)\.?\s*(\d)\.([A-F])\.?([\d.]*)/i.exec(saber || '');
    const texto = plano(String(saber || '').replace(/^\s*(?:LCL|MAT)[.\dA-F]*\s*/i, ''));
    if (area === 'LCL') {
      if (m) {
        const bl = m[2].toUpperCase(), n = m[3].replace(/\.+$/, ''), k = bl + '.' + n, c = +m[1];
        if (bl === 'A') return 'lenguas';
        if (bl === 'C') return 'literatura';
        const r = (COD_LCL_CICLO[c] || {})[k] || COD_LCL[k]; if (r) return r;
      }
      const t = TXT_LCL.find(([, rx]) => rx.test(texto)); return t ? t[0] : 'lectora';
    }
    if (m && m[2].toUpperCase() === 'F') return /^2/.test(m[3]) ? 'equipo' : 'actitud';
    const t = TXT_MAT.find(([, rx]) => rx.test(texto));
    if (t) return t[0];
    return m ? BLOQUE_MAT[m[2].toUpperCase()] : 'operaciones';
  }

  const MAX = { 1: ['20', '50', '99'], 2: ['99', '499', '999'], 3: ['999', '999', '9.999'], 4: ['9.999', '9.999', '9.999'], 5: ['99.999', '99.999', '999.999'], 6: ['999.999', '999.999', '999.999'] };
  const LETRAS = ['con m, p, l, s y t', 'con las letras ya vistas (hasta la ñ)', 'también con rr, ll, ch, g y j'];
  function rellenar(t, curso, T) {
    const c = +curso || 1, i = Math.min(2, Math.max(0, (+T || 1) - 1));
    return t.replace(/\{N\}/g, (MAX[c] || MAX[6])[i])
      .replace(/\{LL\}/g, c === 1 && i === 0 ? 'sin llevadas' : 'con llevadas')
      .replace(/\{LET\}/g, c === 1 ? LETRAS[i] : 'con sílabas trabadas (pla, tre, bri…)');
  }
  // Lista de objetivos, de menos a más, para un saber
  function para(area, saber, curso, T) {
    const c = Math.min(6, Math.max(1, +String(curso).replace(/\D/g, '') || 1)), ciclo = Math.ceil(c / 2);
    const cat = categoria(area, saber, ciclo);
    const g = (B[area] || {})[cat] || B[area][area === 'LCL' ? 'lectora' : 'operaciones'];
    return g[ciclo - 1].map(x => ({ o: rellenar(x.o, c, T), a: rellenar(x.a, c, T) }));
  }
  window.Objetivos = { para, categoria, _B: B };
})();
