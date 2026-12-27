[English](README.md) | [中文](zh.md) | [हिन्दी](hi.md) | **Español** | [العربية](ar.md) | [Français](fr.md)

# Un motor, muchos idiomas: el diseño de la plantilla Thai Lab

26 de diciembre de 2026 · Jonathan Philip Mayo

*Traducción automática del inglés, aún sin revisar por un hablante nativo. En caso de duda, vale la versión en inglés.*

## Resumen

Con esta plantilla se puede añadir un idioma sin reescribir el programa. El programa tiene dos partes: un motor, que enseña, y un paquete de idioma, que contiene todo lo propio de un idioma.

La plantilla ya funciona como [Thai Lab](https://jmayo-dev.com/Thai-Lab/), una aplicación web gratuita con dos cursos completos: tailandés para quienes hablan inglés e inglés estadounidense para quienes hablan tailandés. Cada curso tiene más de 920 lecciones, unas 1,550 palabras, 156 conversaciones, más de 5,400 grabaciones y exámenes de práctica de los niveles A1 a B2.

Tres puntos importan a quien quiera usarla, financiarla o desarrollarla:

- **El método de enseñanza se puede trasladar.** Sus decisiones principales se apoyan en 17 fuentes publicadas, y ninguna depende del tailandés.
- **El motor no nombra ningún idioma.** Una prueba automática lo demuestra al construir un pequeño curso de español solo a partir de un paquete.
- **A la evidencia le falta una parte.** El software está bien probado. Nunca se ha medido cuánto aprende la gente con él, y ningún hablante nativo ha revisado aún el tailandés.

## El problema

La mayor parte del trabajo de un programa de idiomas no es propia de un idioma concreto, pero suele rehacerse para cada uno. Los calendarios de repaso, los tipos de pregunta, la escucha, la práctica oral, el uso sin conexión y el progreso guardado son los mismos problemas en español que en tailandés.

Lo que sí cambia es fácil de subestimar. El tailandés tiene cinco tonos y su propia escritura. El inglés tiene acento de palabra y una ortografía poco fiable. Un programa que esconde esas diferencias en su código solo podrá enseñar el idioma para el que se escribió.

La plantilla responde con una regla: todo lo que vale para un solo idioma va en el paquete de ese idioma. Así, las mejoras del motor llegan a todos los cursos, y quienes escriben un curso trabajan en el idioma y no en el software.

## Cómo enseña

Un botón inicia el día: la aplicación recupera las palabras que están a punto de olvidarse, enseña una lección corta y luego alterna entre escuchar, hablar, conversar y leer. Cada parte responde a un hallazgo de la investigación.

| Hallazgo | Qué hace el motor |
|---|---|
| La práctica espaciada tiene un efecto de medio a grande en el aprendizaje de idiomas [1] | Palabras, letras y oraciones enteras vuelven según un calendario |
| El momento adecuado para repasar se puede predecir a partir de cómo olvidamos [2] | Un modelo de memoria abierto recupera cada elemento cuando la probabilidad de recordarlo es de cerca del 90% |
| Las palabras que aparecen más veces se aprenden mejor [3] | Oraciones adicionales y una historia de 26 episodios repiten palabras que solo saldrían una vez |
| Un curso debe equilibrar comprensión, producción, estudio y fluidez [4] | La sesión diaria rota entre las cuatro |
| Animar a corregir el propio error funciona mejor que dar la respuesta [5] | El primer error recibe una pista y un segundo intento |
| Repetir una exposición en menos tiempo da fluidez [6, 7] | Se vuelve a contar cada episodio en 60, 45 y 30 segundos |
| Hablar con una computadora ayuda más cuando hay una meta [8] | Misiones orales con tres cosas que lograr |
| Oír varias voces entrena el oído, tanto para los tonos como para las vocales [9, 10] | Entrenamiento de sonidos con cuatro voces |
| Escribir a mano acelera el aprendizaje de una escritura nueva [15, 16, 17] | Las letras se repasan y luego se escriben de memoria, en pantalla o en papel |
| Pedir una sola lección al día hace que más personas continúen [14] | Una sesión mantiene la racha |

Dos funciones tienen evidencia contradictoria, por eso la aplicación las ofrece sin calificarlas. Ver el tono propio junto a un modelo ayudó en un estudio [11] y en otro no [12]. Hablar a la par de una grabación parece ayudar al ritmo, pero su efecto en sonidos sueltos no está claro [13].

El contenido sigue una regla más, que es una decisión de diseño y no un hallazgo: enseñar lo que la gente dice. En el curso está “What does your brother do?” (¿A qué se dedica tu hermano?). Una revisión automática rechaza “What does your sibling do for work?”, algo que nadie diría.

## Cómo está construida

El motor pide a un paquete palabras, oraciones y reglas, y construye el curso con ellas. Una cuarta parte del código es motor. Unos dos tercios son contenido de idioma, y el resto son imágenes y herramientas hechas para Tailandia.

![Un idioma nuevo añade un paquete; el motor no cambia](images/es-design.png)

Lo que un paquete no contiene, la aplicación no lo muestra. Un idioma sin tonos no tiene entrenamiento de tonos, y un curso sin exámenes no tiene página de exámenes.

La tecnología es sencilla a propósito: HTML, CSS y JavaScript, sin framework ni paquetes añadidos. Funciona en cualquier navegador moderno, se puede alojar gratis, se instala en teléfonos y computadoras sin tienda de aplicaciones y funciona sin conexión una vez guardado el curso. Dos partes necesitan un servidor: iniciar sesión para sincronizar el progreso y el tutor de IA, que es opcional.

## Cómo crear un idioma nuevo

Un curso es útil mucho antes de estar completo. Al principio se necesitan cuatro partes; las demás pueden venir después, y la aplicación simplemente omite lo que el paquete aún no tiene.

| Parte del paquete | Qué contiene | Cuándo |
|---|---|---|
| Archivo del idioma | Letras, cómo se comparan las respuestas, orden de las lecciones | Al principio |
| Palabras y temas | Palabras con significado y lectura, oraciones, dos conversaciones por tema | Al principio |
| Metas | Lo que cada sección permite hacer (“Puedo…”) | Al principio |
| Textos de la interfaz | Todos los botones y mensajes en el idioma del alumno | Al principio |
| Grabaciones | Una por palabra y oración; mientras tanto habla la voz del dispositivo | Después |
| Gramática, notas, historias, lectura | Lecciones cortas, notas de uso, textos más largos | Después |
| Ejercicios de escritura y de sonido | El trazo de cada letra, los sonidos que practicar | Después |
| Exámenes y su práctica | Siguen el modelo del examen acreditado del propio idioma | Al final |

Los pasos, en orden:

1.  Copiar el paquete del idioma más cercano: el inglés para letras latinas, el tailandés para un idioma con escritura propia o tonos.
2.  Escribir tres temas: saludos, personas y comida.
3.  Ejecutar el verificador, que enumera con palabras sencillas lo que falta.
4.  Pedir a un hablante nativo que corrija esos tres temas antes de escribir más. Un error detectado aquí no se repite en decenas de temas posteriores.
5.  Escribir el resto del primer nivel, empezando por las palabras más comunes, y publicarlo.
6.  Añadir grabaciones, gramática, lectura y más niveles. Los exámenes van al final.

Un primer nivel tiene unos 18 temas y 500 palabras, y vale la pena publicarlo por sí solo. Un curso del tamaño de los de Thai Lab tiene 79 temas, unas 1,550 palabras, 2,200 oraciones y 156 conversaciones.

Un paquete terminado se puede publicar de dos maneras. Dentro del programa actual, comparte un motor y una dirección. Como programa propio, tiene su nombre y su aspecto, pero hay que copiarle las mejoras del motor. La primera manera funciona hoy con dos cursos; la segunda aún no la ha probado nadie.

## Cómo se cuida la calidad

Cada cambio debe pasar 24 archivos de pruebas automáticas antes de llegar al sitio web. Protegen un curso de maneras que la corrección de textos no puede.

| Las pruebas detienen una publicación cuando | Por qué importa |
|---|---|
| Se usa una palabra antes de que una lección la enseñe | A los principiantes nunca se les pide algo que no han visto |
| Una palabra u oración pierde el nombre con el que se guarda el progreso | Cambiar la redacción de un curso no borra el progreso de nadie |
| Un texto no tiene grabación, o una grabación no tiene texto | Nada queda mudo y nada dice lo que no es |
| Se pronuncia una frase en inglés que nadie diría (cada idioma nuevo tiene su propia lista) | El curso sigue siendo natural al crecer |
| Un examen pide un tipo de tarea que las lecciones no practicaron | Los exámenes evalúan lo que se enseñó |
| El motor nombra un idioma | La plantilla sigue siendo una plantilla |
| En un navegador real, una página está en blanco, es demasiado ancha o tiene texto demasiado tenue para leerse | Se puede usar de verdad lo que se construyó |

La última prueba se añadió tras una prueba completa del programa el 26 de diciembre de 2026. El recorrido automático había respondido bien todas las preguntas de todas las lecciones, y aun así los exámenes mostraban texto oscuro sobre fondo oscuro. Los botones funcionaban, así que las pruebas que solo pulsaban botones no notaron nada. Los idiomas nuevos ya empiezan con esa protección.

## Qué se ha medido

El contenido de los cursos se comparó con sus propios exámenes, y se escribieron lecciones para lo que faltaba. Así se añadieron 15 temas y 31 lecciones de gramática.

![Gráfico: las lecciones enseñan al menos el 98.5% de las palabras de cada examen](images/es-exam-words.png)

Otros resultados de diciembre de 2026:

- **Las lecciones funcionan.** Un script completó 3,706 lecciones en un navegador real, con los dos cursos y su práctica. Se aceptaron las 38,134 respuestas correctas.
- **Las grabaciones se entienden con ruido.** Con un ruido tan fuerte como la voz, un reconocedor de voz acertó entre el 80 y el 92% del texto, según la voz. Antes de mejorar las grabaciones acertaba entre el 63 y el 73%.
- **Los tonos del tailandés son claros.** Una prueba de tono reconoció como se esperaba 511 de 519 tonos grabados.
- **Los exámenes conservan la forma de los reales.** Tienen las mismas partes, número de preguntas, tiempos y notas de aprobado que [LanguageCert A1](https://languagecert.org/en/language-exams/english/languagecert-international-esol/a1-preliminary-2275) y los de Cambridge [A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/), [B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/) y [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/), con textos originales. Son exámenes de práctica: no están acreditados ni tienen relación con esas instituciones.

## Límites

El software va por delante de la evidencia, y conviene sopesar estos puntos antes de confiar en él.

- **No se ha medido el aprendizaje.** Los estudios citados marcan una dirección. La mayoría trata de personas que aprenden inglés o los tonos del mandarín, a menudo en el aula, y ninguno probó este programa.
- **Ningún hablante nativo ha revisado el tailandés.** Se comprobó con diccionarios, reglas ortográficas y datos de pronunciación. Eso detecta errores, no frases poco naturales.
- **Las voces están hechas por computadora.** Las cuatro voces tailandesas son una sola voz modificada de cuatro formas, así que ofrecen menos variedad que las personas reales de los estudios.
- **El curso es más pequeño de lo que indican sus niveles.** Enseña unas 1,550 palabras; quien tiene un nivel B2 suele conocer varios miles. Aprobar aquí un examen de práctica es una señal, no una prueba.
- **Los dispositivos reales son lo menos probado.** Las pruebas automáticas se hicieron solo en Chrome, no en Safari ni en teléfonos reales.
- **Algunas partes aún conocen solo el tailandés y el inglés:** el lector de exámenes, las instrucciones del tutor de IA, las imágenes de fondo y las herramientas de voz. Cada una necesita trabajo para un tercer idioma.

## Qué viene después

Cuatro pasos convertirían una plantilla que funciona en una plantilla demostrada, en este orden:

1.  **Que un hablante nativo revise el curso de tailandés,** primero las oraciones y después las voces. La aplicación tiene una página para ello que guarda los resultados en una hoja de cálculo.
2.  **Crear un tercer idioma pequeño:** tres temas, revisados por un hablante nativo. Así se sabrá cuánto tiempo lleva de verdad un tema, algo que nadie sabe todavía.
3.  **Medir el aprendizaje.** La aplicación ya ofrece la misma evaluación al principio, a los 30 días y a los 90 días. Un grupo de voluntarios que haga las tres daría las primeras cifras reales.
4.  **Grabar voces humanas** para las palabras más comunes. Dos o tres personas, mujeres y hombres, valen más que una sola con más palabras.

## Referencias

1.  Kim & Webb (2022). The effects of spaced practice on second language learning. *Language Learning, 72*(1). [Enlace](https://ir.lib.uwo.ca/etd/8600/)
2.  Ye, Su & Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *ACM SIGKDD*. [Enlace](https://doi.org/10.1145/3534678.3539081)
3.  Uchihara, Webb & Yanagisawa (2019). The effects of repetition on incidental vocabulary learning. *Language Learning, 69*(3). [Enlace](https://doi.org/10.1111/lang.12343)
4.  Nation (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1). [Enlace](https://doi.org/10.2167/illt039.0)
5.  Lyster & Saito (2010). Oral feedback in classroom SLA. *Studies in Second Language Acquisition, 32*(2). [Enlace](https://doi.org/10.1017/S0272263109990520)
6.  Nation (1989). Improving speaking fluency. *System, 17*(3).
7.  de Jong & Perfetti (2011). Fluency training in the ESL classroom. *Language Learning, 61*(2). [Enlace](https://doi.org/10.1111/j.1467-9922.2010.00620.x)
8.  Hou & Min (2025). Dialogue-based computer-assisted language learning systems for second language speaking development. *ReCALL*. [Enlace](https://doi.org/10.1017/S0958344025100268)
9.  Uchihara, Karas & Thomson (2025). High variability phonetic training (HVPT). *Studies in Second Language Acquisition*. [Enlace](https://doi.org/10.1017/S0272263125100879)
10. Zhang, Cheng & Zhang (2021). The role of talker variability in nonnative phonetic learning. *Journal of Speech, Language, and Hearing Research, 64*(12). [Enlace](https://doi.org/10.1044/2021_JSLHR-21-00181)
11. Chen (2024). Computer-aided feedback on the pronunciation of Mandarin Chinese tones. *Computer Assisted Language Learning, 37*(3). [Enlace](https://doi.org/10.1080/09588221.2022.2037652)
12. Cheng (2017). Can visual feedback improve English speakers’ Mandarin tone production? Boston University. [Enlace](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003)
13. Whitworth (2024). Shadowing for pronunciation: A systematic review. Tesis de maestría, University of Oxford. [Enlace](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
14. Yu (2020). Improving the streak. Informe de Duolingo sobre su propia aplicación, sin revisión por pares. [Enlace](https://blog.duolingo.com/improving-the-streak)
15. Berninger et al. (1997). Treatment of handwriting problems in beginning writers. *Journal of Educational Psychology, 89*(4). [Enlace](https://doi.org/10.1037/0022-0663.89.4.652)
16. Wiley & Rapp (2021). The effects of handwriting experience on literacy learning. *Psychological Science, 32*(7). [Enlace](https://doi.org/10.1177/0956797621993111)
17. Li & James (2016). Handwriting generates variable visual output to facilitate symbol learning. *Journal of Experimental Psychology: General, 145*(3). [Enlace](https://doi.org/10.1037/xge0000134)
