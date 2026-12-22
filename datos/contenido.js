/* Generado por fuente/construir.py: no editar a mano. */
window.BIBLIA = {
 "unidades": [
  {
   "u": 1,
   "mes": "Marzo",
   "tema_en": "Hello, school!",
   "tema_es": "Hola, escuela"
  },
  {
   "u": 2,
   "mes": "Abril",
   "tema_en": "Me and my family",
   "tema_es": "Yo y mi familia"
  },
  {
   "u": 3,
   "mes": "Mayo",
   "tema_en": "What I wear and how I feel",
   "tema_es": "Ropa y cómo me siento"
  },
  {
   "u": 4,
   "mes": "Junio",
   "tema_en": "Food!",
   "tema_es": "La comida"
  },
  {
   "u": 5,
   "mes": "Agosto",
   "tema_en": "My home, my town",
   "tema_es": "Mi casa, mi barrio"
  },
  {
   "u": 6,
   "mes": "Septiembre",
   "tema_en": "Animals and nature",
   "tema_es": "Animales y naturaleza"
  },
  {
   "u": 7,
   "mes": "Octubre",
   "tema_en": "Free time",
   "tema_es": "Tiempo libre"
  },
  {
   "u": 8,
   "mes": "Noviembre",
   "tema_en": "My day, my year",
   "tema_es": "Mi día, mi año"
  }
 ],
 "julio": "Julio: 2 semanas comodín (receso de invierno, repaso y actos).",
 "grados": [
  {
   "grado": 1,
   "titulo": "1.º grado",
   "nivel": "Inicial (Pre A1). Oral + dibujo; imprenta mayúscula; copian palabras sueltas.",
   "frases": [
    "Hello! I'm…",
    "Goodbye!",
    "It's red."
   ],
   "vocabulario": "hello, goodbye · red, blue, yellow, green · pencil, book, bag, crayon, rubber, ruler",
   "hojas": [
    {
     "id": "g1-h1",
     "titulo_en": "Hello! I'm…",
     "titulo_es": "¡Hola! Soy…",
     "audio": {
      "en": "Hello! Hello! Hello, class!\nI'm Sofi. Hello, Sofi!\nI'm Tomi. Hello, Tomi!\nNow you. Hello! I'm…\nGoodbye! Goodbye, class! Goodbye!",
      "es": "¡Hola! ¡Hola! ¡Hola, chicos!\nSoy Sofi. ¡Hola, Sofi!\nSoy Tomi. ¡Hola, Tomi!\nAhora vos. ¡Hola! Soy…\n¡Chau! ¡Chau, chicos! ¡Chau!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Dibujate. Repasá HELLO.",
       "consigna_en": "Draw yourself. Trace.",
       "bloques": [
        {
         "t": "dibujo",
         "etiqueta": "ME"
        },
        {
         "t": "trazar",
         "palabras": [
          "HELLO"
         ]
        }
       ],
       "respuestas": [
        "Dibujo libre de sí mismo.",
        "HELLO repasado (no importa si se sale un poco)."
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Dibujate. Repasá y copiá tu nombre.",
       "consigna_en": "Draw yourself. Trace and write your name.",
       "bloques": [
        {
         "t": "dibujo",
         "etiqueta": "ME"
        },
        {
         "t": "trazar",
         "palabras": [
          "HELLO",
          "I'M"
         ]
        },
        {
         "t": "lineas",
         "n": 1,
         "prompt": "MY NAME (tu nombre)"
        }
       ],
       "respuestas": [
        "Dibujo libre.",
        "HELLO e I'M repasados.",
        "Su nombre copiado en imprenta mayúscula (el modelo se lo das vos en el pizarrón)."
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Dibujate a vos y a un amigo. Repasá y escribí.",
       "consigna_en": "Draw you and a friend. Trace and write.",
       "bloques": [
        {
         "t": "dibujo",
         "etiquetas": [
          "ME",
          "MY FRIEND"
         ]
        },
        {
         "t": "trazar",
         "palabras": [
          "HELLO, I'M",
          "GOODBYE"
         ]
        },
        {
         "t": "lineas",
         "n": 1,
         "prompt": "HELLO, I'M ______ (tu nombre)"
        }
       ],
       "respuestas": [
        "Dos dibujos.",
        "HELLO, I'M y GOODBYE repasados.",
        "HELLO, I'M + su nombre."
       ]
      }
     ],
     "clase": {
      "objetivo": "Saludar, despedirse y decir el nombre.",
      "material": "Nada. La hoja 1 al final (opcional).",
      "arranque": [
       {
        "en": "Hello! Hello!",
        "es": "Poné el audio (o leé el guion en voz alta). Solo escuchan: cada vez que oyen «Hello» saludan con la mano."
       },
       {
        "en": "Goodbye!",
        "es": "Segunda vuelta: cuando oyen «Goodbye» se tapan los ojos. Nadie tiene que hablar todavía."
       }
      ],
      "mostrar": [
       {
        "en": "Hello, row one!",
        "es": "Saludá fila por fila (Hola, fila uno). Que te contesten «Hello!»."
       },
       {
        "en": "I'm (tu nombre).",
        "es": "Presentate tocándote el pecho (Soy…). Ellos: «Hello, (tu nombre)!»."
       }
      ],
      "practicar": [
       {
        "en": "Hello! I'm ___.",
        "es": "Ronda de la pelota (o un borrador): el que la recibe dice «Hello! I'm ___» y todos contestan «Hello, ___!». Con 30 chicos: una fila por vez."
       },
       {
        "en": "Goodbye!",
        "es": "Hoja 1 en el nivel de cada uno. Cierre: «Goodbye, class!» y lo dicen todos."
       }
      ],
      "control": {
       "en": "Hello! What's your name?",
       "es": "Elegí 3 chicos al azar (¿Cómo te llamás?).",
       "ok": "Contestan «I'm ___» o «Hello, I'm ___»."
      },
      "error": {
       "que": "Dicen «I'm is Juan» o «My name Juan».",
       "como": "No digas «no»: repetí bien con una sonrisa («Yes! I'm Juan!») y que lo repita una vez."
      }
     }
    },
    {
     "id": "g1-h2",
     "titulo_en": "Colours",
     "titulo_es": "Los colores",
     "audio": {
      "en": "Listen and colour.\nNumber one. Red. The balloon is red.\nNumber two. Blue. The balloon is blue.\nNumber three. Yellow. The balloon is yellow.\nNumber four. Green. The balloon is green.\nWell done!",
      "es": "Escuchá y pintá.\nNúmero uno. Rojo. El globo es rojo.\nNúmero dos. Azul. El globo es azul.\nNúmero tres. Amarillo. El globo es amarillo.\nNúmero cuatro. Verde. El globo es verde.\n¡Muy bien!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y pintá cada globo.",
       "consigna_en": "Listen and colour.",
       "bloques": [
        {
         "t": "colorear",
         "items": [
          {
           "ic": "balloon",
           "num": 1
          },
          {
           "ic": "balloon",
           "num": 2
          },
          {
           "ic": "balloon",
           "num": 3
          },
          {
           "ic": "balloon",
           "num": 4
          }
         ]
        }
       ],
       "respuestas": [
        "1 rojo · 2 azul · 3 amarillo · 4 verde"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Leé el color y pintá.",
       "consigna_en": "Read and colour.",
       "bloques": [
        {
         "t": "colorear",
         "items": [
          {
           "ic": "balloon",
           "txt": "BLUE"
          },
          {
           "ic": "balloon",
           "txt": "GREEN"
          },
          {
           "ic": "balloon",
           "txt": "RED"
          },
          {
           "ic": "balloon",
           "txt": "YELLOW"
          }
         ]
        }
       ],
       "respuestas": [
        "Cada globo del color que dice abajo (azul, verde, rojo, amarillo)."
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escuchá, pintá y copiá el color del banco.",
       "consigna_en": "Listen, colour and write.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "RED",
          "BLUE",
          "YELLOW",
          "GREEN"
         ]
        },
        {
         "t": "colorear",
         "linea": true,
         "items": [
          {
           "ic": "balloon",
           "num": 1
          },
          {
           "ic": "balloon",
           "num": 2
          },
          {
           "ic": "balloon",
           "num": 3
          },
          {
           "ic": "balloon",
           "num": 4
          }
         ]
        }
       ],
       "respuestas": [
        "1 rojo – RED · 2 azul – BLUE · 3 amarillo – YELLOW · 4 verde – GREEN"
       ]
      }
     ],
     "clase": {
      "objetivo": "Reconocer y decir 4 colores.",
      "material": "4 objetos del aula de esos colores (una tapita, una mochila, un lápiz). Lápices de colores para la hoja.",
      "arranque": [
       {
        "en": "Red… blue… yellow… green…",
        "es": "Poné el audio. Mientras escuchan, levantan el lápiz del color que oyen (si no tienen, señalan algo de ese color en el aula)."
       }
      ],
      "mostrar": [
       {
        "en": "Red. It's red.",
        "es": "Mostrá cada objeto (Es rojo). Repiten primero susurrando y después fuerte: así participan todos, no solo los de adelante."
       }
      ],
      "practicar": [
       {
        "en": "Touch something red!",
        "es": "Tocá algo rojo: se mueven en el lugar y tocan algo de ese color. 4 rondas."
       },
       {
        "en": "Listen and colour.",
        "es": "Hoja 2 en el nivel de cada uno. El audio se pasa 2 veces."
       }
      ],
      "control": {
       "en": "What colour?",
       "es": "Mostrá un objeto a 3 chicos distintos (¿De qué color?).",
       "ok": "Contestan el color: «Red!»."
      },
      "error": {
       "que": "Dicen «gren» o «yelou».",
       "como": "Exagerá la i larga de green (griin) con una sonrisa bien estirada; yellow con la y de «yo»."
      }
     }
    },
    {
     "id": "g1-h3",
     "titulo_en": "My school bag",
     "titulo_es": "Mi mochila",
     "audio": {
      "en": "Listen and circle.\nNumber one. A pencil. A pencil.\nNumber two. A book. A book.\nNumber three. A ruler. A ruler.\nNumber four. A rubber. A rubber.\nNumber five. A crayon. A crayon.\nNumber six. A bag. A bag.",
      "es": "Escuchá y rodeá.\nNúmero uno. Un lápiz.\nNúmero dos. Un libro.\nNúmero tres. Una regla.\nNúmero cuatro. Una goma.\nNúmero cinco. Un crayón.\nNúmero seis. Una mochila."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y rodeá el dibujo.",
       "consigna_en": "Listen and circle.",
       "bloques": [
        {
         "t": "rodear",
         "filas": [
          [
           "pencil",
           "book",
           "bag"
          ],
          [
           "bag",
           "book",
           "ruler"
          ],
          [
           "crayon",
           "ruler",
           "rubber"
          ],
          [
           "rubber",
           "pencil",
           "bag"
          ],
          [
           "book",
           "crayon",
           "ruler"
          ],
          [
           "ruler",
           "rubber",
           "bag"
          ]
         ]
        }
       ],
       "respuestas": [
        "1 lápiz · 2 libro · 3 regla · 4 goma · 5 crayón · 6 mochila"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Uní cada dibujo con su palabra.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "ic": "pencil"
          },
          {
           "ic": "book"
          },
          {
           "ic": "bag"
          },
          {
           "ic": "crayon"
          },
          {
           "ic": "rubber"
          },
          {
           "ic": "ruler"
          }
         ],
         "der": [
          "BOOK",
          "RULER",
          "PENCIL",
          "BAG",
          "RUBBER",
          "CRAYON"
         ]
        }
       ],
       "respuestas": [
        "lápiz – PENCIL · libro – BOOK · mochila – BAG · crayón – CRAYON · goma – RUBBER · regla – RULER"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Copiá la palabra. Después pintá.",
       "consigna_en": "Copy. Then colour.",
       "bloques": [
        {
         "t": "copiar",
         "items": [
          {
           "ic": "pencil",
           "txt": "PENCIL"
          },
          {
           "ic": "book",
           "txt": "BOOK"
          },
          {
           "ic": "bag",
           "txt": "BAG"
          }
         ]
        },
        {
         "t": "colorear",
         "items": [
          {
           "ic": "pencil",
           "txt": "RED PENCIL"
          },
          {
           "ic": "book",
           "txt": "BLUE BOOK"
          },
          {
           "ic": "bag",
           "txt": "YELLOW BAG"
          },
          {
           "ic": "ruler",
           "txt": "GREEN RULER"
          }
         ]
        }
       ],
       "respuestas": [
        "Las 3 palabras copiadas.",
        "Lápiz rojo · libro azul · mochila amarilla · regla verde."
       ]
      }
     ],
     "clase": {
      "objetivo": "Nombrar 6 útiles (y unirlos con los colores).",
      "material": "Tu cartuchera o mochila real: lápiz, libro, regla, goma, crayón.",
      "arranque": [
       {
        "en": "What's in my bag?",
        "es": "Sacá de tu mochila un útil por vez, despacio y con suspenso (¿Qué hay en mi mochila?), y nombralo: «A pencil!». Ellos miran y escuchan. Después, el audio."
       }
      ],
      "mostrar": [
       {
        "en": "Show me a pencil!",
        "es": "Mostrame un lápiz: cada uno levanta el suyo. Así con los 6."
       }
      ],
      "practicar": [
       {
        "en": "Close your eyes… What's missing?",
        "es": "Poné los 6 útiles en el escritorio. Cierran los ojos, sacás uno y preguntás ¿Qué falta?. 4 rondas."
       },
       {
        "en": "Listen and circle.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What's this?",
       "es": "Levantá un útil (¿Qué es esto?).",
       "ok": "Contestan «A pencil!» (o el útil que mostraste)."
      },
      "error": {
       "que": "Cuando no les sale, lo dicen en castellano («¡lápiz!»).",
       "como": "Hacé el gesto de escribir y empezá la palabra («pen…») para que la terminen. Rubber (británico) y eraser (de EE. UU.) se aceptan las dos."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "Hello! I'm… · Goodbye! · It's red.",
     "vocabulario": "hello, goodbye · red, blue, yellow, green · pencil, book, bag, crayon, rubber, ruler"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "This is my mum. · Touch your nose!",
     "vocabulario": "mum, dad, brother, sister, grandma, grandpa · head, eyes, nose, mouth, ears, hands"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "I'm happy. · It's a T-shirt.",
     "vocabulario": "T-shirt, shoes, hat, dress, trousers, socks · happy, sad, tired, hungry"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "I like apples. Yum!",
     "vocabulario": "apple, banana, orange, pear, grapes, bread, milk, water"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "It's my house. · Where's teddy? In the box.",
     "vocabulario": "house, kitchen, bedroom, bathroom, bed, table · in, on"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "It's a cat. Miaow! · It's sunny.",
     "vocabulario": "cat, dog, bird, fish, rabbit, horse · sunny, rainy"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "I can jump. · I've got a ball.",
     "vocabulario": "ball, doll, car, kite, teddy · jump, run, swim"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "Good morning! Good night! · I'm six!",
     "vocabulario": "morning, night, sun, moon · numbers 1-6 · birthday, cake"
    }
   ]
  },
  {
   "grado": 2,
   "titulo": "2.º grado",
   "nivel": "Inicial (Pre A1). Copian palabras y frases cortas.",
   "frases": [
    "What colour is it? It's…",
    "How many…?",
    "I've got a…"
   ],
   "vocabulario": "red, blue, yellow, green, orange, purple, pink, brown · one to ten · pencil, crayon, book, ruler, rubber, scissors",
   "hojas": [
    {
     "id": "g2-h1",
     "titulo_en": "What colour is it?",
     "titulo_es": "¿De qué color es?",
     "audio": {
      "en": "Listen and colour the crayons.\nNumber one. What colour is it? It's orange.\nNumber two. What colour is it? It's purple.\nNumber three. What colour is it? It's pink.\nNumber four. What colour is it? It's brown.\nNumber five. What colour is it? It's green.",
      "es": "Escuchá y pintá los crayones.\nNúmero uno. ¿De qué color es? Es naranja.\nNúmero dos. ¿De qué color es? Es violeta.\nNúmero tres. Es rosa.\nNúmero cuatro. Es marrón.\nNúmero cinco. Es verde."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y pintá cada crayón.",
       "consigna_en": "Listen and colour.",
       "bloques": [
        {
         "t": "colorear",
         "items": [
          {
           "ic": "crayon",
           "num": 1
          },
          {
           "ic": "crayon",
           "num": 2
          },
          {
           "ic": "crayon",
           "num": 3
          },
          {
           "ic": "crayon",
           "num": 4
          },
          {
           "ic": "crayon",
           "num": 5
          }
         ]
        }
       ],
       "respuestas": [
        "1 naranja · 2 violeta · 3 rosa · 4 marrón · 5 verde"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Leé y pintá.",
       "consigna_en": "Read and colour.",
       "bloques": [
        {
         "t": "colorear",
         "items": [
          {
           "ic": "crayon",
           "txt": "ORANGE"
          },
          {
           "ic": "crayon",
           "txt": "PURPLE"
          },
          {
           "ic": "crayon",
           "txt": "PINK"
          },
          {
           "ic": "crayon",
           "txt": "BROWN"
          },
          {
           "ic": "crayon",
           "txt": "RED"
          },
          {
           "ic": "crayon",
           "txt": "BLUE"
          }
         ]
        }
       ],
       "respuestas": [
        "Cada crayón del color que dice."
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Pintá cada crayón como quieras y escribí la frase.",
       "consigna_en": "Colour and write: It's…",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "red",
          "blue",
          "yellow",
          "green",
          "orange",
          "purple",
          "pink",
          "brown"
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "ic": "crayon",
           "txt": "It's ________ ."
          },
          {
           "ic": "crayon",
           "txt": "It's ________ ."
          },
          {
           "ic": "crayon",
           "txt": "It's ________ ."
          },
          {
           "ic": "crayon",
           "txt": "It's ________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "Frase completa con el color que eligió: «It's purple.» (el color pintado y el escrito tienen que coincidir)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Preguntar y decir el color con frase completa.",
      "material": "Crayones o lápices de colores.",
      "arranque": [
       {
        "en": "What colour is it?",
        "es": "Poné el audio. Cada vez que dicen un color lo buscan con la mirada en el aula y lo señalan, sin hablar."
       }
      ],
      "mostrar": [
       {
        "en": "What colour is it? — It's orange.",
        "es": "Con objetos del aula. Marcá con la mano: la pregunta sube, la respuesta baja."
       }
      ],
      "practicar": [
       {
        "en": "What colour is it?",
        "es": "Detectives de colores, en parejas: uno señala algo y pregunta; el otro contesta con «It's…». Cambian."
       },
       {
        "en": "Listen and colour.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What colour is it?",
       "es": "Señalá 3 objetos y preguntá a 3 chicos.",
       "ok": "Contestan con frase entera: «It's ___.»"
      },
      "error": {
       "que": "Contestan solo «orange» o «is orange» (sin It).",
       "como": "Señalá el objeto al decir «it» y que repitan la frase entera: «It's orange»."
      }
     }
    },
    {
     "id": "g2-h2",
     "titulo_en": "How many?",
     "titulo_es": "¿Cuántos hay?",
     "audio": {
      "en": "Count with me. One, two, three, four, five, six, seven, eight, nine, ten!\nNow listen.\nHow many pencils? Three. Three pencils.\nHow many books? Five. Five books.\nHow many crayons? Seven. Seven crayons.\nHow many rulers? Two. Two rulers.\nHow many bags? Four. Four bags.\nHow many rubbers? Six. Six rubbers.",
      "es": "Contá conmigo del uno al diez.\nAhora escuchá.\n¿Cuántos lápices? Tres.\n¿Cuántos libros? Cinco.\n¿Cuántos crayones? Siete.\n¿Cuántas reglas? Dos.\n¿Cuántas mochilas? Cuatro.\n¿Cuántas gomas? Seis."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Contá y rodeá el número.",
       "consigna_en": "Count and circle.",
       "bloques": [
        {
         "t": "contar",
         "items": [
          {
           "ic": "pencil",
           "n": 3,
           "op": [
            2,
            3,
            4
           ]
          },
          {
           "ic": "book",
           "n": 5,
           "op": [
            5,
            6,
            4
           ]
          },
          {
           "ic": "crayon",
           "n": 7,
           "op": [
            9,
            8,
            7
           ]
          },
          {
           "ic": "ruler",
           "n": 2,
           "op": [
            2,
            1,
            3
           ]
          },
          {
           "ic": "bag",
           "n": 4,
           "op": [
            5,
            4,
            3
           ]
          },
          {
           "ic": "rubber",
           "n": 6,
           "op": [
            6,
            7,
            8
           ]
          }
         ]
        }
       ],
       "respuestas": [
        "3 · 5 · 7 · 2 · 4 · 6"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Contá y escribí el número.",
       "consigna_en": "Count and write.",
       "bloques": [
        {
         "t": "contar",
         "items": [
          {
           "ic": "pencil",
           "n": 3
          },
          {
           "ic": "book",
           "n": 5
          },
          {
           "ic": "crayon",
           "n": 7
          },
          {
           "ic": "ruler",
           "n": 2
          },
          {
           "ic": "bag",
           "n": 4
          },
          {
           "ic": "rubber",
           "n": 6
          }
         ]
        }
       ],
       "respuestas": [
        "3 · 5 · 7 · 2 · 4 · 6"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Contá y escribí el número en palabras.",
       "consigna_en": "Count and write the word.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "two",
          "three",
          "four",
          "five",
          "six",
          "seven",
          "eight",
          "ten"
         ]
        },
        {
         "t": "contar",
         "palabra": true,
         "items": [
          {
           "ic": "pencil",
           "n": 3
          },
          {
           "ic": "book",
           "n": 5
          },
          {
           "ic": "crayon",
           "n": 7
          },
          {
           "ic": "ruler",
           "n": 2
          },
          {
           "ic": "bag",
           "n": 4
          },
          {
           "ic": "rubber",
           "n": 6
          }
         ]
        }
       ],
       "respuestas": [
        "three · five · seven · two · four · six (sobran eight y ten a propósito)"
       ]
      }
     ],
     "clase": {
      "objetivo": "Contar del 1 al 10 y preguntar How many?",
      "material": "Nada (los dedos).",
      "arranque": [
       {
        "en": "One, two, three…",
        "es": "Contá del 1 al 10 golpeando suave el escritorio; ellos escuchan y levantan un dedo por número. Después, el audio."
       }
      ],
      "mostrar": [
       {
        "en": "How many fingers? — Five!",
        "es": "Mostrá dedos y preguntá (¿Cuántos dedos?)."
       }
      ],
      "practicar": [
       {
        "en": "What number is it?",
        "es": "Números en el aire: de espaldas, dibujás un número grande en el aire; lo adivinan en inglés."
       },
       {
        "en": "Count and circle.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "How many windows?",
       "es": "¿Cuántas ventanas hay? (u otra cosa que se pueda contar en el aula).",
       "ok": "Contestan el número en inglés."
      },
      "error": {
       "que": "En coro cuentan bien, pero solos arrancan siempre desde «one» para llegar al siete.",
       "como": "Hacé conteos salteados («five… six… ?») para que digan el número sin recitar toda la cadena."
      }
     }
    },
    {
     "id": "g2-h3",
     "titulo_en": "I've got a…",
     "titulo_es": "Tengo un…",
     "audio": {
      "en": "Hello! I'm Lola. This is my bag.\nI've got a pencil.\nI've got a red crayon.\nI've got a book.\nI've got a ruler.\nOh no! I haven't got a rubber!",
      "es": "¡Hola! Soy Lola. Esta es mi mochila.\nTengo un lápiz.\nTengo un crayón rojo.\nTengo un libro.\nTengo una regla.\n¡Ay, no! ¡No tengo goma!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y marcá ✓ lo que tiene Lola.",
       "consigna_en": "Listen and tick.",
       "bloques": [
        {
         "t": "tick",
         "items": [
          {
           "ic": "pencil"
          },
          {
           "ic": "crayon"
          },
          {
           "ic": "book"
          },
          {
           "ic": "ruler"
          },
          {
           "ic": "rubber"
          },
          {
           "ic": "scissors"
          }
         ]
        }
       ],
       "respuestas": [
        "✓ lápiz, crayón, libro, regla. ✗ goma, tijera."
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá, marcá ✓ y completá las letras.",
       "consigna_en": "Listen, tick and complete.",
       "bloques": [
        {
         "t": "tick",
         "items": [
          {
           "ic": "pencil"
          },
          {
           "ic": "crayon"
          },
          {
           "ic": "book"
          },
          {
           "ic": "ruler"
          },
          {
           "ic": "rubber"
          },
          {
           "ic": "scissors"
          }
         ]
        },
        {
         "t": "completar",
         "items": [
          {
           "ic": "pencil",
           "txt": "P_NC_L"
          },
          {
           "ic": "crayon",
           "txt": "CR_Y_N"
          },
          {
           "ic": "book",
           "txt": "B__K"
          },
          {
           "ic": "ruler",
           "txt": "R_L_R"
          }
         ]
        }
       ],
       "respuestas": [
        "✓ lápiz, crayón, libro, regla.",
        "PENCIL · CRAYON · BOOK · RULER"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Dibujá tu mochila. Escribí qué tenés.",
       "consigna_en": "Draw your bag. Write.",
       "bloques": [
        {
         "t": "dibujo",
         "etiqueta": "MY BAG"
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "I've got a ______________ ."
          },
          {
           "txt": "I've got a ______________ ."
          },
          {
           "txt": "I've got a ______________ ."
          },
          {
           "txt": "I've got a ______________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "4 frases con útiles reales: «I've got a ruler.» (vale cualquier útil bien escrito)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Decir lo que tengo: I've got a…",
      "material": "Tu mochila.",
      "arranque": [
       {
        "en": "I've got a pencil.",
        "es": "Poné el audio. Cada vez que Lola nombra un útil, lo levantan (si lo tienen)."
       }
      ],
      "mostrar": [
       {
        "en": "I've got a pencil.",
        "es": "Sacá cosas de tu mochila tocándote el pecho en «I've» (Tengo un lápiz)."
       }
      ],
      "practicar": [
       {
        "en": "I've got a…",
        "es": "Cada uno levanta un útil y lo dice. Por filas, rápido, como una ola."
       },
       {
        "en": "Listen and tick.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What have you got?",
       "es": "¿Qué tenés? a 3 chicos, mostrando su útil.",
       "ok": "«I've got a ___.»"
      },
      "error": {
       "que": "Dicen «I have a got» o «I got a pencil».",
       "como": "Decila con palmas en 4 golpes: «I've-got-a-PEN-cil». El ritmo arma la frase."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "What colour is it? It's… · How many…? · I've got a…",
     "vocabulario": "8 colours · one to ten · pencil, crayon, book, ruler, rubber, scissors"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "This is my sister. · I've got two eyes.",
     "vocabulario": "family · body: head, arms, legs, eyes, ears, hair"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "Put on your hat! · Are you happy? Yes, I am.",
     "vocabulario": "clothes: jacket, jumper, skirt, shorts, boots · feelings"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "Do you like…? Yes, I do. / No, I don't.",
     "vocabulario": "fruit, vegetables, breakfast food, drinks"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "Where's the cat? It's in / on / under…",
     "vocabulario": "rooms, furniture · in, on, under"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "It's big / small. · Can it fly?",
     "vocabulario": "farm and zoo animals · big, small, fly, swim, run"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "Can you…? Yes, I can. / No, I can't.",
     "vocabulario": "toys · actions: jump, skip, ride a bike, climb"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "It's Monday. · How old are you?",
     "vocabulario": "days of the week · numbers to 20 · birthday"
    }
   ]
  },
  {
   "grado": 3,
   "titulo": "3.º grado",
   "nivel": "Pre A1. Completan palabras; leen frases con dibujo.",
   "frases": [
    "How do you spell…?",
    "What's this? It's a…",
    "There is / There are…"
   ],
   "vocabulario": "the alphabet · eleven to twenty · board, clock, desk, chair, window, door",
   "hojas": [
    {
     "id": "g3-h1",
     "titulo_en": "Spell it!",
     "titulo_es": "¡Deletrealo!",
     "audio": {
      "en": "Listen and circle the letter.\nOne. B.\nTwo. G.\nThree. J.\nFour. E.\nFive. I.\nSix. Y.\nNow listen and write the word.\nP. E. N. Pen.\nB. A. G. Bag.\nB. O. O. K. Book.\nD. E. S. K. Desk.",
      "es": "Escuchá y rodeá la letra: B, G, J, E, I, Y.\nAhora escuchá y escribí la palabra: pen (lapicera), bag (mochila), book (libro), desk (pupitre)."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y rodeá la letra.",
       "consigna_en": "Listen and circle.",
       "bloques": [
        {
         "t": "rodear",
         "texto": true,
         "filas": [
          [
           "B",
           "D",
           "P"
          ],
          [
           "J",
           "G",
           "C"
          ],
          [
           "G",
           "Y",
           "J"
          ],
          [
           "A",
           "E",
           "I"
          ],
          [
           "E",
           "Y",
           "I"
          ],
          [
           "Y",
           "I",
           "W"
          ]
         ]
        }
       ],
       "respuestas": [
        "1 B · 2 G · 3 J · 4 E · 5 I · 6 Y"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y escribí la palabra, una letra en cada cuadrito.",
       "consigna_en": "Listen and write.",
       "bloques": [
        {
         "t": "completar",
         "items": [
          {
           "ic": "pen",
           "txt": "___"
          },
          {
           "ic": "bag",
           "txt": "___"
          },
          {
           "ic": "book",
           "txt": "____"
          },
          {
           "ic": "desk",
           "txt": "____"
          }
         ]
        }
       ],
       "respuestas": [
        "PEN · BAG · BOOK · DESK"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escuchá y escribí. Después deletreá tu nombre y el de 2 compañeros.",
       "consigna_en": "Listen and write. Spell names.",
       "bloques": [
        {
         "t": "completar",
         "items": [
          {
           "ic": "pen",
           "txt": "___"
          },
          {
           "ic": "bag",
           "txt": "___"
          },
          {
           "ic": "book",
           "txt": "____"
          },
          {
           "ic": "desk",
           "txt": "____"
          }
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "How do you spell your name? ______________"
          },
          {
           "txt": "Friend 1: ______________"
          },
          {
           "txt": "Friend 2: ______________"
          }
         ]
        }
       ],
       "respuestas": [
        "PEN · BAG · BOOK · DESK",
        "Nombres escritos letra por letra con guiones (M-A-R-T-A)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Reconocer letras en inglés y deletrear palabras cortas.",
      "material": "Pizarrón.",
      "arranque": [
       {
        "en": "B… G… J…",
        "es": "Poné el audio. Levantan la mano cuando escuchan una letra que está en su nombre."
       }
      ],
      "mostrar": [
       {
        "en": "A — E — I",
        "es": "Escribí grande las 3 letras que más confunden con su sonido: A suena «ei», E suena «i», I suena «ai». Dejalas todo el mes en un rincón del pizarrón."
       }
      ],
      "practicar": [
       {
        "en": "P-E-N. What is it?",
        "es": "Deletreás una palabra de un objeto del aula; el que la descubre la señala (nadie queda afuera: no se elimina a nadie)."
       },
       {
        "en": "Listen and write.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "How do you spell «pen»?",
       "es": "¿Cómo se deletrea «pen»?",
       "ok": "«P-E-N.»"
      },
      "error": {
       "que": "Leen las vocales en castellano: dicen «a» por A y «e» por E.",
       "como": "Volvé al rincón del pizarrón: A = «ei», E = «i», I = «ai». Señalalo sin decir nada."
      }
     }
    },
    {
     "id": "g3-h2",
     "titulo_en": "Numbers 11 to 20",
     "titulo_es": "Números del 11 al 20",
     "audio": {
      "en": "Listen and write the number.\nOne. Fifteen pencils.\nTwo. Twelve books.\nThree. Twenty chairs.\nFour. Thirteen crayons.\nFive. Eighteen rulers.\nSix. Eleven bags.",
      "es": "Escuchá y escribí el número.\nUno. Quince lápices.\nDos. Doce libros.\nTres. Veinte sillas.\nCuatro. Trece crayones.\nCinco. Dieciocho reglas.\nSeis. Once mochilas."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Uní el número con su palabra.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "txt": "11"
          },
          {
           "txt": "12"
          },
          {
           "txt": "13"
          },
          {
           "txt": "14"
          },
          {
           "txt": "15"
          }
         ],
         "der": [
          "thirteen",
          "fifteen",
          "eleven",
          "fourteen",
          "twelve"
         ]
        }
       ],
       "respuestas": [
        "11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y escribí el número.",
       "consigna_en": "Listen and write.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "ic": "pencil",
           "txt": "______ pencils"
          },
          {
           "ic": "book",
           "txt": "______ books"
          },
          {
           "ic": "chair",
           "txt": "______ chairs"
          },
          {
           "ic": "crayon",
           "txt": "______ crayons"
          },
          {
           "ic": "ruler",
           "txt": "______ rulers"
          },
          {
           "ic": "bag",
           "txt": "______ bags"
          }
         ]
        }
       ],
       "respuestas": [
        "15 · 12 · 20 · 13 · 18 · 11"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Contá en tu aula y escribí.",
       "consigna_en": "Count in your classroom and write.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "ic": "chair",
           "txt": "There are ______ chairs."
          },
          {
           "ic": "desk",
           "txt": "There are ______ desks."
          },
          {
           "ic": "boy",
           "txt": "There are ______ boys."
          },
          {
           "ic": "girl",
           "txt": "There are ______ girls."
          },
          {
           "ic": "window",
           "txt": "There are ______ windows."
          }
         ]
        },
        {
         "t": "lineas",
         "n": 1,
         "prompt": "We are ______ in my class. (en palabras: «twenty-five»)"
        }
       ],
       "respuestas": [
        "Depende de su aula: se corrige que el número esté en inglés y bien escrito."
       ]
      }
     ],
     "clase": {
      "objetivo": "Decir y escribir los números del 11 al 20.",
      "material": "Nada. Cuaderno para el bingo.",
      "arranque": [
       {
        "en": "Fifteen… twelve… twenty…",
        "es": "Poné el audio. Mientras escuchan, escriben el número en el aire con el dedo."
       }
      ],
      "mostrar": [
       {
        "en": "thir-TEEN",
        "es": "Los -teen se dicen fuerte al final: palmada en «TEEN». Compará thirteen (13) con thirty (30)."
       }
      ],
      "practicar": [
       {
        "en": "Bingo!",
        "es": "Bingo del 11 al 20: dibujan 6 casilleros en el cuaderno y eligen 6 números. Vos cantás."
       },
       {
        "en": "Listen and write.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What number is it?",
       "es": "Escribí 17 en el pizarrón (¿Qué número es?).",
       "ok": "«Seventeen.»"
      },
      "error": {
       "que": "Confunden thirteen con thirty y fourteen con forty.",
       "como": "Los -teen se estiran: «fif-TEEEN». Los -ty, cortos: «FIF-ty»."
      }
     }
    },
    {
     "id": "g3-h3",
     "titulo_en": "My classroom",
     "titulo_es": "Mi aula",
     "audio": {
      "en": "My classroom.\nHello! I'm Nico. This is my classroom.\nThere is a big board. There is a clock.\nThere are twenty chairs and ten desks.\nThere are two windows.\nI like my classroom!",
      "es": "Mi aula.\n¡Hola! Soy Nico. Esta es mi aula.\nHay un pizarrón grande. Hay un reloj.\nHay veinte sillas y diez pupitres.\nHay dos ventanas.\n¡Me gusta mi aula!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Uní cada dibujo con su palabra.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "ic": "board"
          },
          {
           "ic": "clock"
          },
          {
           "ic": "desk"
          },
          {
           "ic": "chair"
          },
          {
           "ic": "window"
          },
          {
           "ic": "door"
          }
         ],
         "der": [
          "chair",
          "door",
          "board",
          "window",
          "clock",
          "desk"
         ]
        }
       ],
       "respuestas": [
        "pizarrón – board · reloj – clock · pupitre – desk · silla – chair · ventana – window · puerta – door"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Completá con la palabra del banco.",
       "consigna_en": "Complete.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "clock",
          "desk",
          "door",
          "window"
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "ic": "clock",
           "txt": "What's this? It's a ________ ."
          },
          {
           "ic": "desk",
           "txt": "What's this? It's a ________ ."
          },
          {
           "ic": "door",
           "txt": "What's this? It's a ________ ."
          },
          {
           "ic": "window",
           "txt": "What's this? It's a ________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "clock · desk · door · window"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Leé (o escuchá) el texto de Nico. Marcá T (verdadero) o F (falso). Después escribí sobre tu aula.",
       "consigna_en": "Read. True or false? Write.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Hello! I'm Nico. This is my classroom. There is a big board. There is a clock. There are twenty chairs and ten desks. There are two windows. I like my classroom!"
        },
        {
         "t": "vf",
         "items": [
          "There is a clock.",
          "There are thirty chairs.",
          "There are two windows.",
          "Nico doesn't like his classroom."
         ]
        },
        {
         "t": "lineas",
         "n": 2,
         "prompt": "In my classroom there is… There are…"
        }
       ],
       "respuestas": [
        "T · F (twenty) · T · F",
        "Dos frases propias con There is / There are."
       ]
      }
     ],
     "clase": {
      "objetivo": "Preguntar What's this? y describir el aula con There is / There are.",
      "material": "Nada: se usa el aula.",
      "arranque": [
       {
        "en": "This is my classroom.",
        "es": "Poné el audio de Nico. Mientras escuchan, señalan en SU aula lo que Nico nombra."
       }
      ],
      "mostrar": [
       {
        "en": "What's this? — It's a clock.",
        "es": "Señalá objetos y respondé vos primero; después ellos."
       }
      ],
      "practicar": [
       {
        "en": "Point and ask.",
        "es": "En parejas: uno señala y pregunta «What's this?», el otro contesta. 2 minutos y cambian."
       },
       {
        "en": "Read and write.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What's this?",
       "es": "Señalá la puerta.",
       "ok": "«It's a door.»"
      },
      "error": {
       "que": "Dicen «It's door» (sin a) o «Is a door» (sin It).",
       "como": "Una palmita en «a»: «It's – a – door». La frase tiene 3 golpes."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "How do you spell…? · What's this? It's a… · There is / There are…",
     "vocabulario": "alphabet · 11 to 20 · classroom objects and furniture"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "Who's this? · He/She has got…",
     "vocabulario": "family · long/short hair, tall, short, glasses"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "He's wearing… · How do you feel?",
     "vocabulario": "clothes · feelings: happy, sad, angry, scared, tired"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "I like / I don't like… · Can I have…, please?",
     "vocabulario": "food, drinks, meals"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "There's a… in the kitchen. · in, on, under, next to",
     "vocabulario": "house, furniture, prepositions"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "What's he doing? He's running. · Animals can…",
     "vocabulario": "animals · actions with -ing"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "Let's play! · I can… / I can't…",
     "vocabulario": "sports, games, toys · abilities"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "What's the weather like? · It's Monday.",
     "vocabulario": "days, months, weather, seasons"
    }
   ]
  },
  {
   "grado": 4,
   "titulo": "4.º grado",
   "nivel": "Pre A1, o entrada desde cero (en provincias donde inglés arranca en 4.º). Oraciones cortas con modelo.",
   "frases": [
    "Good morning! What's your name?",
    "How do you spell it?",
    "My favourite subject is…",
    "There is / There are…"
   ],
   "vocabulario": "good morning, hello, goodbye, see you · Maths, Spanish, Science, Social Studies, PE, Art, Music, English · board, door, window, chair, desk, clock",
   "hojas": [
    {
     "id": "g4-h1",
     "titulo_en": "Good morning!",
     "titulo_es": "¡Buen día!",
     "audio": {
      "en": "Number one. Good morning, class! Good morning, teacher!\nNumber two. Hello! What's your name? My name is Martina.\nHow do you spell it? M. A. R. T. I. N. A.\nNice to meet you, Martina!\nNumber three. Goodbye, Martina!\nNumber four. See you tomorrow!",
      "es": "Uno. ¡Buen día, chicos! ¡Buen día, seño!\nDos. ¡Hola! ¿Cómo te llamás? Me llamo Martina. ¿Cómo se escribe? M-A-R-T-I-N-A. ¡Encantada, Martina!\nTres. ¡Chau, Martina!\nCuatro. ¡Hasta mañana!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y numerá en el orden en que los oís (1 a 4).",
       "consigna_en": "Listen and number.",
       "bloques": [
        {
         "t": "ordenar",
         "items": [
          "Goodbye!",
          "Good morning!",
          "See you tomorrow!",
          "Hello!"
         ]
        }
       ],
       "respuestas": [
        "Goodbye 3 · Good morning 1 · See you tomorrow 4 · Hello 2"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Completá el diálogo con el banco.",
       "consigna_en": "Complete the dialogue.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "morning",
          "name",
          "spell",
          "meet"
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "A: Good ________ , class!"
          },
          {
           "txt": "B: Hello! What's your ________ ?"
          },
          {
           "txt": "C: My name is Martina."
          },
          {
           "txt": "B: How do you ________ it?"
          },
          {
           "txt": "C: M-A-R-T-I-N-A."
          },
          {
           "txt": "B: Nice to ________ you!"
          }
         ]
        }
       ],
       "respuestas": [
        "morning · name · spell · meet"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escribí tu propio diálogo con un compañero (4 líneas). Usá el modelo.",
       "consigna_en": "Write your dialogue.",
       "bloques": [
        {
         "t": "texto",
         "txt": "A: Hello! What's your name?   B: My name is ___.   A: How do you spell it?   B: ___-___-___.   A: Nice to meet you!"
        },
        {
         "t": "lineas",
         "n": 4
        }
       ],
       "respuestas": [
        "Diálogo de 4 líneas con saludo, nombre, deletreo y «Nice to meet you». El nombre deletreado con guiones."
       ]
      }
     ],
     "clase": {
      "objetivo": "Saludar según el momento, presentarse y deletrear el nombre.",
      "material": "Nada.",
      "arranque": [
       {
        "en": "Good morning, class!",
        "es": "Poné el audio 2 veces. Primera: solo escuchan. Segunda: levantan la mano cuando oyen a alguien deletrear."
       }
      ],
      "mostrar": [
       {
        "en": "Good morning / Good afternoon",
        "es": "Dibujá un sol arriba (mañana) y un sol bajando (tarde). Saludá según el turno de tu escuela."
       }
      ],
      "practicar": [
       {
        "en": "Hello! What's your name? How do you spell it?",
        "es": "Saludan a 3 compañeros: preguntan el nombre y se lo deletrean. Con curso grande: por filas, sin levantarse."
       },
       {
        "en": "Listen and number.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "How do you spell your name?",
       "es": "¿Cómo se escribe tu nombre?, a 3 chicos.",
       "ok": "Lo deletrean con las letras en inglés."
      },
      "error": {
       "que": "Dicen «My name's is…» o saludan «Good morning» a la tarde.",
       "como": "«My name's» ya trae el «is»: tachalo en el pizarrón. Y el sol dibujado les recuerda el turno."
      }
     }
    },
    {
     "id": "g4-h2",
     "titulo_en": "School subjects",
     "titulo_es": "Las materias",
     "audio": {
      "en": "Hi! I'm Lucía. Today is Monday.\nToday I've got Maths, Spanish, English and PE.\nI like PE! It's my favourite subject.\nI haven't got Music today.",
      "es": "¡Hola! Soy Lucía. Hoy es lunes.\nHoy tengo Matemática, Prácticas del Lenguaje, Inglés y Educación Física.\n¡Me gusta Educación Física! Es mi materia favorita.\nHoy no tengo Música."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Uní cada dibujo con su materia.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "ic": "maths"
          },
          {
           "ic": "science"
          },
          {
           "ic": "art"
          },
          {
           "ic": "music"
          },
          {
           "ic": "pe"
          },
          {
           "ic": "english"
          }
         ],
         "der": [
          "Music",
          "English",
          "Maths",
          "PE",
          "Science",
          "Art"
         ]
        }
       ],
       "respuestas": [
        "Maths (Matemática) · Science (Naturales) · Art (Plástica) · Music (Música) · PE (Educación Física) · English (Inglés)"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y marcá ✓ las materias que tiene Lucía hoy.",
       "consigna_en": "Listen and tick.",
       "bloques": [
        {
         "t": "tick",
         "items": [
          {
           "ic": "maths",
           "txt": "Maths"
          },
          {
           "ic": "lengua",
           "txt": "Spanish"
          },
          {
           "ic": "music",
           "txt": "Music"
          },
          {
           "ic": "english",
           "txt": "English"
          },
          {
           "ic": "art",
           "txt": "Art"
          },
          {
           "ic": "pe",
           "txt": "PE"
          }
         ]
        }
       ],
       "respuestas": [
        "✓ Maths, Spanish, English, PE. ✗ Music, Art."
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escuchá y marcá ✓. Después escribí sobre vos.",
       "consigna_en": "Listen and tick. Write about you.",
       "bloques": [
        {
         "t": "tick",
         "items": [
          {
           "ic": "maths",
           "txt": "Maths"
          },
          {
           "ic": "lengua",
           "txt": "Spanish"
          },
          {
           "ic": "music",
           "txt": "Music"
          },
          {
           "ic": "english",
           "txt": "English"
          },
          {
           "ic": "art",
           "txt": "Art"
          },
          {
           "ic": "pe",
           "txt": "PE"
          }
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "I like ________________ ."
          },
          {
           "txt": "I don't like ________________ ."
          },
          {
           "txt": "My favourite subject is ________________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "✓ Maths, Spanish, English, PE.",
        "Tres frases propias; las materias van sin «the»."
       ]
      }
     ],
     "clase": {
      "objetivo": "Nombrar las materias y decir cuál me gusta.",
      "material": "Las tarjetas de materias de la hoja (o dibujos rápidos en el pizarrón).",
      "arranque": [
       {
        "en": "Today I've got Maths…",
        "es": "Poné el audio de Lucía. Cada vez que nombra una materia, hacen la mímica que vos les mostraste (PE: saltar en el lugar; Music: tambor)."
       }
      ],
      "mostrar": [
       {
        "en": "Maths, Spanish, Science…",
        "es": "Dibujo de cada materia + nombre. Ojo: Spanish es Prácticas del Lenguaje y Social Studies, Ciencias Sociales."
       }
      ],
      "practicar": [
       {
        "en": "Guess the subject!",
        "es": "Uno hace la mímica de una materia y el resto adivina en inglés. 5 rondas."
       },
       {
        "en": "Listen and tick.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What's your favourite subject?",
       "es": "¿Cuál es tu materia favorita?",
       "ok": "«My favourite subject is ___.»"
      },
      "error": {
       "que": "Dicen «Math» o «I like the Maths».",
       "como": "Maths lleva s (británico). Las materias van sin «the»: «I like Maths»."
      }
     }
    },
    {
     "id": "g4-h3",
     "titulo_en": "In my classroom",
     "titulo_es": "En mi aula",
     "audio": {
      "en": "This is my classroom.\nThere is a board. There is a door.\nThere are three windows.\nThere are eight chairs and four desks.\nThere is a clock on the wall.",
      "es": "Esta es mi aula.\nHay un pizarrón. Hay una puerta.\nHay tres ventanas.\nHay ocho sillas y cuatro pupitres.\nHay un reloj en la pared."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Contá y rodeá el número.",
       "consigna_en": "Count and circle.",
       "bloques": [
        {
         "t": "contar",
         "items": [
          {
           "ic": "board",
           "n": 1,
           "op": [
            1,
            2,
            3
           ]
          },
          {
           "ic": "window",
           "n": 3,
           "op": [
            2,
            3,
            4
           ]
          },
          {
           "ic": "chair",
           "n": 8,
           "op": [
            6,
            7,
            8
           ]
          },
          {
           "ic": "desk",
           "n": 4,
           "op": [
            4,
            5,
            3
           ]
          }
         ]
        }
       ],
       "respuestas": [
        "1 · 3 · 8 · 4"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y completá con is o are y el número.",
       "consigna_en": "Complete with is / are.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "ic": "board",
           "txt": "There ____ a board."
          },
          {
           "ic": "window",
           "txt": "There ____ ______ windows."
          },
          {
           "ic": "chair",
           "txt": "There ____ ______ chairs."
          },
          {
           "ic": "desk",
           "txt": "There ____ ______ desks."
          },
          {
           "ic": "clock",
           "txt": "There ____ a clock."
          }
         ]
        }
       ],
       "respuestas": [
        "is · are three · are eight · are four · is"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Dibujá tu aula y escribí 4 frases.",
       "consigna_en": "Draw your classroom. Write.",
       "bloques": [
        {
         "t": "dibujo",
         "etiqueta": "MY CLASSROOM"
        },
        {
         "t": "lineas",
         "n": 4,
         "prompt": "There is… / There are…"
        }
       ],
       "respuestas": [
        "Cuatro frases: There is + uno; There are + número + plural con s."
       ]
      }
     ],
     "clase": {
      "objetivo": "Describir el aula con There is (uno) y There are (varios).",
      "material": "Nada.",
      "arranque": [
       {
        "en": "This is my classroom.",
        "es": "Poné el audio. Mientras escuchan, cuentan con los dedos lo que se nombra."
       }
      ],
      "mostrar": [
       {
        "en": "There is a board. There are three windows.",
        "es": "Un dedo arriba = There is. La mano abierta = There are."
       }
      ],
      "practicar": [
       {
        "en": "True or false?",
        "es": "Decís frases sobre SU aula («There are ten windows»): si es verdad, se paran; si es mentira, quedan sentados."
       },
       {
        "en": "Count and complete.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "How many windows? Say: There are…",
       "es": "¿Cuántas ventanas? Decilo con There are…",
       "ok": "«There are (número) windows.»"
      },
      "error": {
       "que": "Dicen «There is three windows» o «There are a board».",
       "como": "Uno = is, muchos = are. Gesto de un dedo / mano abierta antes de que hablen."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "Good morning! What's your name? How do you spell it? · My favourite subject is… · There is/are…",
     "vocabulario": "greetings · school subjects · classroom"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "I've got… · He's tall. She's got long hair.",
     "vocabulario": "family · appearance"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "I'm wearing… · I feel… because…",
     "vocabulario": "clothes · feelings"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "I have … for breakfast. · Do you like…?",
     "vocabulario": "meals: breakfast, lunch, dinner · food"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "Where's the…? It's next to… · I live in a…",
     "vocabulario": "rooms · places in town · prepositions"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "Penguins live in… · They eat…",
     "vocabulario": "wild animals · habitats · weather"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "I play / I go … on Saturdays. · Can you…?",
     "vocabulario": "sports · hobbies · free-time verbs"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "What time is it? It's … o'clock. · I get up at…",
     "vocabulario": "the time · daily routine verbs"
    }
   ]
  },
  {
   "grado": 5,
   "titulo": "5.º grado",
   "nivel": "A1. Párrafo corto con modelo.",
   "frases": [
    "What day is it today?",
    "On Monday I have…",
    "He/She has… · likes… · doesn't like…",
    "Do you like…? Yes, I do. / No, I don't."
   ],
   "vocabulario": "Monday to Sunday · today, tomorrow · timetable · Maths, Spanish, Science, Social Studies, PE, Art, Music, English",
   "hojas": [
    {
     "id": "g5-h1",
     "titulo_en": "Days of the week",
     "titulo_es": "Los días de la semana",
     "audio": {
      "en": "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.\nListen again.\nMonday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.\nWhat day is it today? Today is Monday.\nTomorrow is Tuesday.\nOn Saturday and Sunday there's no school!",
      "es": "Los días de la semana, dos veces.\n¿Qué día es hoy? Hoy es lunes.\nMañana es martes.\n¡El sábado y el domingo no hay escuela!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y numerá los días del 1 al 7.",
       "consigna_en": "Listen and number.",
       "bloques": [
        {
         "t": "ordenar",
         "items": [
          "Friday",
          "Monday",
          "Sunday",
          "Wednesday",
          "Tuesday",
          "Saturday",
          "Thursday"
         ]
        }
       ],
       "respuestas": [
        "Friday 5 · Monday 1 · Sunday 7 · Wednesday 3 · Tuesday 2 · Saturday 6 · Thursday 4"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Completá las letras que faltan.",
       "consigna_en": "Complete.",
       "bloques": [
        {
         "t": "completar",
         "items": [
          {
           "txt": "M_ND_Y"
          },
          {
           "txt": "T_ESD_Y"
          },
          {
           "txt": "W_DN_SD_Y"
          },
          {
           "txt": "TH_RSD_Y"
          },
          {
           "txt": "FR_D_Y"
          },
          {
           "txt": "S_T_RD_Y"
          },
          {
           "txt": "S_ND_Y"
          }
         ]
        }
       ],
       "respuestas": [
        "MONDAY · TUESDAY · WEDNESDAY · THURSDAY · FRIDAY · SATURDAY · SUNDAY"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Contestá con frase completa.",
       "consigna_en": "Answer.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "txt": "What day is it today? Today is ________________ ."
          },
          {
           "txt": "Tomorrow is ________________ ."
          },
          {
           "txt": "Yesterday was ________________ ."
          },
          {
           "txt": "My favourite day is ____________ because ________________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "Depende del día. Días con mayúscula. Yesterday was = ayer fue."
       ]
      }
     ],
     "clase": {
      "objetivo": "Decir los días y qué día es hoy.",
      "material": "Nada.",
      "arranque": [
       {
        "en": "Monday, Tuesday…",
        "es": "Poné el audio. 7 chicos pasan al frente; a cada uno le toca un día y se para cuando lo escucha."
       }
      ],
      "mostrar": [
       {
        "en": "Today is… Tomorrow is…",
        "es": "Escribí arriba del pizarrón: «Today is ___». Que lo completen ellos cada clase del año."
       }
      ],
      "practicar": [
       {
        "en": "What's the next day?",
        "es": "Decís un día y contestan el siguiente. Después, al revés (el anterior)."
       },
       {
        "en": "Listen and number.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What day is it today?",
       "es": "¿Qué día es hoy?",
       "ok": "«Today is ___.»"
      },
      "error": {
       "que": "Pronuncian Wednesday como se escribe («wed-nes-dei») y escriben los días en minúscula.",
       "como": "Wednesday suena «uénsdei» (la d no se dice). En inglés los días van siempre con mayúscula."
      }
     }
    },
    {
     "id": "g5-h2",
     "titulo_en": "Mateo's timetable",
     "titulo_es": "El horario de Mateo",
     "audio": {
      "en": "Hi, I'm Mateo. This is my timetable.\nOn Monday I have Maths, English and Spanish.\nOn Tuesday I have Spanish, PE and Social Studies.\nOn Wednesday I have Science, Maths and English.\nOn Thursday I have Maths, Music and PE.\nOn Friday I have Art, Spanish and Maths.\nMy favourite day is Thursday, because I have Music and PE!",
      "es": "Hola, soy Mateo. Este es mi horario.\nEl lunes tengo Matemática, Inglés y Prácticas del Lenguaje.\nEl martes, Prácticas del Lenguaje, Educación Física y Sociales.\nEl miércoles, Naturales, Matemática e Inglés.\nEl jueves, Matemática, Música y Educación Física.\nEl viernes, Plástica, Prácticas del Lenguaje y Matemática.\nMi día favorito es el jueves, ¡porque tengo Música y Educación Física!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Mirá el horario de Mateo. Marcá T (verdadero) o F (falso).",
       "consigna_en": "Read. True or false?",
       "bloques": [
        {
         "t": "tabla",
         "cab": [
          "",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
         ],
         "filas": [
          [
           "1",
           "Maths",
           "Spanish",
           "Science",
           "Maths",
           "Art"
          ],
          [
           "2",
           "English",
           "PE",
           "Maths",
           "Music",
           "Spanish"
          ],
          [
           "3",
           "Spanish",
           "Social Studies",
           "English",
           "PE",
           "Maths"
          ]
         ]
        },
        {
         "t": "vf",
         "items": [
          "On Monday Mateo has English.",
          "On Friday he has Music.",
          "On Tuesday he has PE.",
          "His favourite day is Monday."
         ]
        }
       ],
       "respuestas": [
        "T · F · T · F (es Thursday)"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Mirá el horario y completá.",
       "consigna_en": "Read and complete.",
       "bloques": [
        {
         "t": "tabla",
         "cab": [
          "",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
         ],
         "filas": [
          [
           "1",
           "Maths",
           "Spanish",
           "Science",
           "Maths",
           "Art"
          ],
          [
           "2",
           "English",
           "PE",
           "Maths",
           "Music",
           "Spanish"
          ],
          [
           "3",
           "Spanish",
           "Social Studies",
           "English",
           "PE",
           "Maths"
          ]
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "On Wednesday he has ________ , ________ and ________ ."
          },
          {
           "txt": "On ________ he has Art."
          },
          {
           "txt": "He has Music on ________ ."
          },
          {
           "txt": "His favourite day is ________ ."
          }
         ]
        }
       ],
       "respuestas": [
        "Science, Maths and English · Friday · Thursday · Thursday"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Armá TU horario y escribí sobre él.",
       "consigna_en": "Write your timetable.",
       "bloques": [
        {
         "t": "tabla",
         "cab": [
          "",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
         ],
         "filas": [
          [
           "1",
           "",
           "",
           "",
           "",
           ""
          ],
          [
           "2",
           "",
           "",
           "",
           "",
           ""
          ],
          [
           "3",
           "",
           "",
           "",
           "",
           ""
          ]
         ]
        },
        {
         "t": "lineas",
         "n": 3,
         "prompt": "On Monday I have… · My favourite day is… because…"
        }
       ],
       "respuestas": [
        "Horario propio en inglés + 3 frases con On + día."
       ]
      }
     ],
     "clase": {
      "objetivo": "Leer un horario y decir qué materias hay cada día (I have / he has).",
      "material": "El horario real del grado (si lo tenés pegado en el aula).",
      "arranque": [
       {
        "en": "This is my timetable.",
        "es": "Poné el audio de Mateo mirando el horario de la hoja. Siguen con el dedo cada día que nombra."
       }
      ],
      "mostrar": [
       {
        "en": "On Monday I have… / He has…",
        "es": "Escribí las dos: yo = I have; él/ella = he/she has."
       }
      ],
      "practicar": [
       {
        "en": "What day is it?",
        "es": "Decís 2 materias del horario de Mateo («Art and Spanish») y adivinan el día."
       },
       {
        "en": "Read and complete.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What do you have on Monday?",
       "es": "¿Qué tienen ustedes el lunes?",
       "ok": "«On Monday I have ___ and ___.»"
      },
      "error": {
       "que": "Dicen «In Monday» o «He have».",
       "como": "Con los días va «on» (on Monday). Con he/she, has."
      }
     }
    },
    {
     "id": "g5-h3",
     "titulo_en": "Do you like Art?",
     "titulo_es": "¿Te gusta Plástica?",
     "audio": {
      "en": "Do you like Maths, Sara?\nYes, I do. I love Maths!\nDo you like Music?\nNo, I don't.\nDo you like Art?\nYes, I do.\nAnd PE? Do you like PE?\nNo, I don't. I don't like PE.",
      "es": "¿Te gusta Matemática, Sara? Sí. ¡Me encanta!\n¿Te gusta Música? No.\n¿Te gusta Plástica? Sí.\n¿Y Educación Física? No, no me gusta."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá a Sara. Rodeá la carita: le gusta o no le gusta.",
       "consigna_en": "Listen and circle.",
       "bloques": [
        {
         "t": "caritas",
         "items": [
          {
           "ic": "maths",
           "txt": "Maths"
          },
          {
           "ic": "music",
           "txt": "Music"
          },
          {
           "ic": "art",
           "txt": "Art"
          },
          {
           "ic": "pe",
           "txt": "PE"
          }
         ]
        }
       ],
       "respuestas": [
        "Maths ☺ · Music ☹ · Art ☺ · PE ☹"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y completá con el banco.",
       "consigna_en": "Listen and complete.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "likes",
          "like",
          "Maths",
          "Music"
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "Sara ________ Maths."
          },
          {
           "txt": "She doesn't like ________ ."
          },
          {
           "txt": "She ________ Art."
          },
          {
           "txt": "She doesn't ________ PE."
          }
         ]
        }
       ],
       "respuestas": [
        "likes · Music · likes · like (ojo: después de doesn't no va la s)"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Encuesta: preguntá a 3 compañeros «Do you like…?». Marcá ✓ o ✗ y escribí.",
       "consigna_en": "Class survey. Write.",
       "bloques": [
        {
         "t": "tabla",
         "cab": [
          "Name",
          "Maths",
          "Art",
          "Music",
          "PE"
         ],
         "filas": [
          [
           "",
           "",
           "",
           "",
           ""
          ],
          [
           "",
           "",
           "",
           "",
           ""
          ],
          [
           "",
           "",
           "",
           "",
           ""
          ]
         ]
        },
        {
         "t": "lineas",
         "n": 3,
         "prompt": "___ likes ___ but he/she doesn't like ___."
        }
       ],
       "respuestas": [
        "Tres frases con likes (con s) y doesn't like (sin s)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Preguntar y contar gustos: Do you like…? / She likes… / She doesn't like…",
      "material": "Nada.",
      "arranque": [
       {
        "en": "Do you like Maths?",
        "es": "Poné el audio. Pulgar arriba cuando Sara dice que sí, pulgar abajo cuando dice que no."
       }
      ],
      "mostrar": [
       {
        "en": "I like / She likes / She doesn't like",
        "es": "En el pizarrón, la s de «likes» en otro color: «la s de she»."
       }
      ],
      "practicar": [
       {
        "en": "Do you like Art?",
        "es": "Encuesta en parejas: 4 preguntas cada uno, contestan «Yes, I do / No, I don't»."
       },
       {
        "en": "Listen and complete.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "Does Sara like PE?",
       "es": "¿A Sara le gusta Educación Física?",
       "ok": "«No, she doesn't.» o «She doesn't like PE.»"
      },
      "error": {
       "que": "Dicen «She like Maths» (sin s) o «She don't like».",
       "como": "Volvé a la s de color. Con she/he: likes, doesn't like."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "What day is it today? · On Monday I have… · She likes… / doesn't like…",
     "vocabulario": "days · timetable · school subjects"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "This is my cousin. · He's friendly and funny.",
     "vocabulario": "extended family · personality adjectives"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "I'm wearing… · I always / never…",
     "vocabulario": "clothes and accessories · feelings · frequency"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "How much is…? It's … pesos. · Can I have…, please?",
     "vocabulario": "menu · food · prices · numbers to 100"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "Is there a… in your town? · It's next to / opposite…",
     "vocabulario": "places in town · prepositions of place"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "An elephant is bigger than a… · It was sunny yesterday.",
     "vocabulario": "animals · comparatives · weather · was/were"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "She always plays… · How often…?",
     "vocabulario": "hobbies · adverbs of frequency"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "I get up at… · What time do you…?",
     "vocabulario": "daily routine · the time · months and dates"
    }
   ]
  },
  {
   "grado": 6,
   "titulo": "6.º grado",
   "nivel": "A1. Párrafo corto propio.",
   "frases": [
    "My name is… I'm… years old. I live in…",
    "Where's…? He's in the library.",
    "What's your name? How old are you? Where do you live?"
   ],
   "vocabulario": "age, city, family, pet, hobby · classroom, library, playground, gym, dining room, computer room",
   "hojas": [
    {
     "id": "g6-h1",
     "titulo_en": "All about me",
     "titulo_es": "Todo sobre mí",
     "audio": {
      "en": "Hi! My name is Valentina, but my friends call me Vale.\nI'm eleven years old.\nI live in Rosario with my mum, my dad and my little brother, Juan.\nI've got a dog called Pancho.\nI'm in sixth grade.\nMy favourite subject is Science and I love football.\nAfter school I play with my friends.",
      "es": "¡Hola! Me llamo Valentina, pero mis amigos me dicen Vale. Tengo once años. Vivo en Rosario con mi mamá, mi papá y mi hermanito Juan. Tengo un perro que se llama Pancho. Estoy en sexto grado. Mi materia favorita es Ciencias Naturales y me encanta el fútbol. Después de la escuela juego con mis amigos."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Leé (o escuchá) a Vale. Marcá T (verdadero) o F (falso).",
       "consigna_en": "Read. True or false?",
       "bloques": [
        {
         "t": "texto",
         "txt": "Hi! My name is Valentina, but my friends call me Vale. I'm eleven years old. I live in Rosario with my mum, my dad and my little brother, Juan. I've got a dog called Pancho. I'm in sixth grade. My favourite subject is Science and I love football. After school I play with my friends."
        },
        {
         "t": "vf",
         "items": [
          "Valentina is twelve.",
          "She lives in Rosario.",
          "She has got a cat.",
          "Her favourite subject is Science.",
          "She likes football."
         ]
        }
       ],
       "respuestas": [
        "F (eleven) · T · F (a dog) · T · T"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Completá la ficha de Vale.",
       "consigna_en": "Complete Vale's card.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Hi! My name is Valentina, but my friends call me Vale. I'm eleven years old. I live in Rosario with my mum, my dad and my little brother, Juan. I've got a dog called Pancho. I'm in sixth grade. My favourite subject is Science and I love football. After school I play with my friends."
        },
        {
         "t": "tabla",
         "cab": [
          "",
          "Vale"
         ],
         "filas": [
          [
           "Age",
           ""
          ],
          [
           "City",
           ""
          ],
          [
           "Family",
           ""
          ],
          [
           "Pet",
           ""
          ],
          [
           "Favourite subject",
           ""
          ],
          [
           "Hobby",
           ""
          ]
         ]
        }
       ],
       "respuestas": [
        "eleven · Rosario · mum, dad, brother Juan · a dog (Pancho) · Science · football"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escribí tu presentación siguiendo el modelo de Vale.",
       "consigna_en": "Write about you.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Checklist: name · age · city · family · pet · favourite subject · hobby"
        },
        {
         "t": "lineas",
         "n": 7,
         "prompt": "Hi! My name is…"
        }
       ],
       "respuestas": [
        "Párrafo de 6-7 líneas con los 7 datos. Edad con «I'm eleven», no con «have»."
       ]
      }
     ],
     "clase": {
      "objetivo": "Leer y escribir una presentación personal.",
      "material": "Nada.",
      "arranque": [
       {
        "en": "Hi! My name is Valentina…",
        "es": "Poné el audio. Antes, en el pizarrón: «¿Cuántos años tiene? ¿Tiene mascota?». Escuchan para contestar eso."
       }
      ],
      "mostrar": [
       {
        "en": "I'm eleven. I live in… I've got…",
        "es": "Subrayá en el texto las 3 frases clave: edad, ciudad, lo que tiene."
       }
      ],
      "practicar": [
       {
        "en": "Who is it?",
        "es": "Leés datos de un chico del grado sin decir el nombre («He's eleven, he's got two cats…»); adivinan quién es."
       },
       {
        "en": "Read and write.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "How old are you?",
       "es": "¿Cuántos años tenés?",
       "ok": "«I'm eleven.» / «I'm twelve.»"
      },
      "error": {
       "que": "Dicen «I have eleven years» (pasado del castellano).",
       "como": "En inglés la edad se «es»: I'm eleven. Escribilo en un cartel."
      }
     }
    },
    {
     "id": "g6-h2",
     "titulo_en": "Around my school",
     "titulo_es": "Por mi escuela",
     "audio": {
      "en": "Where's Tomás? He's in the library. He's reading a book.\nWhere's Ana? She's in the playground. She's playing.\nWhere's Mr Pérez? He's in the gym.\nWhere are Lisa and Sam? They're in the computer room.\nWhere's Paula? She's in the dining room. She's having lunch.",
      "es": "¿Dónde está Tomás? En la biblioteca, leyendo.\n¿Dónde está Ana? En el patio, jugando.\n¿Dónde está el profe Pérez? En el gimnasio.\n¿Dónde están Lisa y Sam? En la sala de computación.\n¿Dónde está Paula? En el comedor, almorzando."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá y uní cada persona con el lugar.",
       "consigna_en": "Listen and match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "txt": "Tomás"
          },
          {
           "txt": "Ana"
          },
          {
           "txt": "Mr Pérez"
          },
          {
           "txt": "Lisa and Sam"
          },
          {
           "txt": "Paula"
          }
         ],
         "der": [
          "gym",
          "dining room",
          "library",
          "computer room",
          "playground"
         ]
        }
       ],
       "respuestas": [
        "Tomás – library · Ana – playground · Mr Pérez – gym · Lisa and Sam – computer room · Paula – dining room"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y completá.",
       "consigna_en": "Listen and complete.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "ic": "library",
           "txt": "Tomás is in the ________________ ."
          },
          {
           "ic": "playground",
           "txt": "Ana is in the ________________ ."
          },
          {
           "ic": "pe",
           "txt": "Mr Pérez is in the ________________ ."
          },
          {
           "ic": "laptop",
           "txt": "Lisa and Sam ______ in the computer room."
          },
          {
           "ic": "dining",
           "txt": "Where ______ Paula? She's in the dining room."
          }
         ]
        }
       ],
       "respuestas": [
        "library · playground · gym · are · is"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escribí sobre tu escuela.",
       "consigna_en": "Write about your school.",
       "bloques": [
        {
         "t": "lineas",
         "n": 5,
         "prompt": "In my school there is a… · There isn't a… · My favourite place is… because…"
        }
       ],
       "respuestas": [
        "Cinco frases. Lugares con «the» después de in: in the library."
       ]
      }
     ],
     "clase": {
      "objetivo": "Nombrar los lugares de la escuela y decir dónde está alguien.",
      "material": "Un plano rápido de TU escuela en el pizarrón (4 rectángulos con nombre).",
      "arranque": [
       {
        "en": "Where's Tomás?",
        "es": "Poné el audio. Mientras escuchan, señalan en el plano del pizarrón el lugar que nombran."
       }
      ],
      "mostrar": [
       {
        "en": "He's in the library.",
        "es": "Where's + una persona; Where are + dos o más."
       }
      ],
      "practicar": [
       {
        "en": "Where's the head teacher?",
        "es": "Preguntás por gente real de la escuela (la directora, el portero); contestan dónde suele estar."
       },
       {
        "en": "Listen and complete.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "Where are Lisa and Sam?",
       "es": "¿Dónde están Lisa y Sam?",
       "ok": "«They're in the computer room.»"
      },
      "error": {
       "que": "Dicen «Where is Lisa and Sam?» o «He's in library» (sin the).",
       "como": "Dos personas = are. Y los lugares de la escuela van con the: in the library."
      }
     }
    },
    {
     "id": "g6-h3",
     "titulo_en": "Meet a new classmate",
     "titulo_es": "Conocé a un compañero nuevo",
     "audio": {
      "en": "What's your name?\nI'm Bruno.\nHow old are you?\nI'm twelve.\nWhere do you live?\nI live in Córdoba.\nHave you got any brothers or sisters?\nYes, I've got a sister.\nWhat's your favourite subject?\nArt.\nWhat do you like doing?\nI like drawing and skating.",
      "es": "¿Cómo te llamás? Bruno. ¿Cuántos años tenés? Doce. ¿Dónde vivís? En Córdoba. ¿Tenés hermanos? Sí, una hermana. ¿Materia favorita? Plástica. ¿Qué te gusta hacer? Dibujar y patinar."
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Uní cada pregunta con la respuesta de Bruno.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "txt": "What's your name?"
          },
          {
           "txt": "How old are you?"
          },
          {
           "txt": "Where do you live?"
          },
          {
           "txt": "What's your favourite subject?"
          },
          {
           "txt": "What do you like doing?"
          }
         ],
         "der": [
          "I live in Córdoba.",
          "Drawing and skating.",
          "I'm Bruno.",
          "Art.",
          "I'm twelve."
         ]
        }
       ],
       "respuestas": [
        "name – I'm Bruno · old – I'm twelve · live – Córdoba · subject – Art · doing – Drawing and skating"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Ordená las palabras y escribí la pregunta.",
       "consigna_en": "Order the words.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "txt": "name / your / What's / ?  →  ______________________"
          },
          {
           "txt": "are / old / you / How / ?  →  ______________________"
          },
          {
           "txt": "you / live / do / Where / ?  →  ______________________"
          },
          {
           "txt": "favourite / What's / subject / your / ?  →  ______________________"
          }
         ]
        }
       ],
       "respuestas": [
        "What's your name? · How old are you? · Where do you live? · What's your favourite subject?"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Entrevistá a un compañero y escribí sobre él o ella.",
       "consigna_en": "Interview a classmate. Write.",
       "bloques": [
        {
         "t": "tabla",
         "cab": [
          "Question",
          "Answer"
         ],
         "filas": [
          [
           "What's your name?",
           ""
          ],
          [
           "How old are you?",
           ""
          ],
          [
           "Where do you live?",
           ""
          ],
          [
           "Have you got any brothers or sisters?",
           ""
          ],
          [
           "What's your favourite subject?",
           ""
          ],
          [
           "What do you like doing?",
           ""
          ]
         ]
        },
        {
         "t": "lineas",
         "n": 3,
         "prompt": "His/Her name is… He/She is… He/She lives in…"
        }
       ],
       "respuestas": [
        "Tabla completa + 3 frases en tercera persona (lives, likes, has got)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Hacer las preguntas para conocer a alguien.",
      "material": "Nada.",
      "arranque": [
       {
        "en": "What's your name? — I'm Bruno.",
        "es": "Poné el audio. Antes: «¿Cuántos años tiene Bruno y dónde vive?». Escuchan para contestar."
       }
      ],
      "mostrar": [
       {
        "en": "Where do you live?",
        "es": "Preguntas con do: «Where DO you live?», «What DO you like doing?». El do se marca con un golpe."
       }
      ],
      "practicar": [
       {
        "en": "Interview",
        "es": "En parejas, 6 preguntas cada uno. Con curso grande: rondas de 2 minutos y cambian de pareja."
       },
       {
        "en": "Read and write.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "Where do you live?",
       "es": "¿Dónde vivís?",
       "ok": "«I live in ___.»"
      },
      "error": {
       "que": "Preguntan «Where you live?» (sin do).",
       "como": "Las preguntas con live, like y have llevan do: «Where do you live?». Golpe en el do."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "My name is… I'm… I live in… · Where's…? He's in the library. · What's your name? Where do you live?",
     "vocabulario": "personal information · school places"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "Who's your…? · Her brother's name is…",
     "vocabulario": "family · appearance · personality · possessive 's"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "What's the matter? I've got a headache.",
     "vocabulario": "clothes · health problems: headache, cold, sore throat"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "How much / How many…? · We need…",
     "vocabulario": "recipes · quantities · cooking verbs"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "How do I get to…? Go straight on. Turn left.",
     "vocabulario": "places in town · directions"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "Yesterday it rained. · The bird flew away.",
     "vocabulario": "weather · nature · past simple (regular)"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "I played… last weekend. · Did you…?",
     "vocabulario": "free-time activities · past simple questions"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "When's your birthday? · I was born in…",
     "vocabulario": "months · ordinal numbers · dates · life events"
    }
   ]
  },
  {
   "grado": 7,
   "titulo": "7.º grado",
   "nivel": "A1+ hacia A2, o entrada desde cero. Texto corto propio con and, because, then.",
   "frases": [
    "I'm… I live in… I love… because…",
    "I went to… I swam… I ate… I saw…",
    "First… Then… Finally…"
   ],
   "vocabulario": "went, swam, ate, saw, had, was · stayed, visited, played, watched · beach, mountains, sea, bus, plane, camping",
   "hojas": [
    {
     "id": "g7-h1",
     "titulo_en": "Hello again!",
     "titulo_es": "¡Hola de nuevo!",
     "audio": {
      "en": "Hi!\nI'm Joaquín and I'm twelve.\nI'm in seventh grade.\nI live in Mendoza with my mum and my grandma.\nI've got two cats.\nI love English because I like songs and series.\nI don't like Maths because it's difficult for me.\nThis year I want to learn a lot!",
      "es": "¡Hola! Soy Joaquín y tengo doce años. Estoy en séptimo. Vivo en Mendoza con mi mamá y mi abuela. Tengo dos gatos. Me encanta Inglés porque me gustan las canciones y las series. No me gusta Matemática porque me cuesta. ¡Este año quiero aprender un montón!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Leé (o escuchá) a Joaquín. Uní cada pregunta con su respuesta.",
       "consigna_en": "Read and match.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Hi! I'm Joaquín and I'm twelve. I'm in seventh grade. I live in Mendoza with my mum and my grandma. I've got two cats. I love English because I like songs and series. I don't like Maths because it's difficult for me. This year I want to learn a lot!"
        },
        {
         "t": "unir",
         "izq": [
          {
           "txt": "How old is he?"
          },
          {
           "txt": "Where does he live?"
          },
          {
           "txt": "Has he got a pet?"
          },
          {
           "txt": "Why does he love English?"
          },
          {
           "txt": "Why doesn't he like Maths?"
          }
         ],
         "der": [
          "Because it's difficult for him.",
          "In Mendoza.",
          "He's twelve.",
          "Because he likes songs and series.",
          "Yes, two cats."
         ]
        }
       ],
       "respuestas": [
        "twelve – He's twelve · live – Mendoza · pet – two cats · English – songs and series · Maths – it's difficult"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Completá el texto de Martín con el banco.",
       "consigna_en": "Complete.",
       "bloques": [
        {
         "t": "banco",
         "palabras": [
          "am",
          "live",
          "have got",
          "because",
          "don't"
         ]
        },
        {
         "t": "frases",
         "items": [
          {
           "txt": "Hi! I ______ Martín and I'm thirteen."
          },
          {
           "txt": "I ______ in Salta with my dad."
          },
          {
           "txt": "I ______ a dog called Rayo."
          },
          {
           "txt": "I love PE ______ I like running."
          },
          {
           "txt": "I ______ like Science."
          }
         ]
        }
       ],
       "respuestas": [
        "am · live · have got · because · don't"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escribí tu presentación (6-8 líneas). Usá and, because y but.",
       "consigna_en": "Write about you.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Checklist: age · grade · city and family · pets · a subject you love and WHY (because…) · a subject you don't like and why · one thing you want this year"
        },
        {
         "t": "lineas",
         "n": 8,
         "prompt": "Hi! I'm…"
        }
       ],
       "respuestas": [
        "Texto con and, because y but bien usados. Después de because va una oración completa (because IT is fun)."
       ]
      }
     ],
     "clase": {
      "objetivo": "Presentarse con más detalle y dar razones con because.",
      "material": "Nada.",
      "arranque": [
       {
        "en": "Hi! I'm Joaquín…",
        "es": "Poné el audio. Antes: «¿Qué materia le encanta y por qué?». Escuchan para contestar."
       }
      ],
      "mostrar": [
       {
        "en": "I love English because I like songs.",
        "es": "Escribí 3 conectores: and (y), but (pero), because (porque). Ejemplos tuyos."
       }
      ],
      "practicar": [
       {
        "en": "Because…",
        "es": "Ronda rápida: decís «I love PE because…» y cada uno lo termina distinto."
       },
       {
        "en": "Read and write.",
        "es": "Hoja 1 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "Why do you like English?",
       "es": "¿Por qué te gusta Inglés? (o no)",
       "ok": "«Because…» + oración completa."
      },
      "error": {
       "que": "Dicen «because is fun» (sin it).",
       "como": "Después de because va sujeto + verbo: because IT is fun / because I like…"
      }
     }
    },
    {
     "id": "g7-h2",
     "titulo_en": "My summer holidays",
     "titulo_es": "Mis vacaciones de verano",
     "audio": {
      "en": "Hi!\nI'm Martina.\nIn the summer holidays I went to the beach in Mar del Plata with my family.\nWe went by bus.\nI swam in the sea every day and I ate a lot of ice cream.\nOne day I saw a big crab!\nWe didn't go to the mountains.\nIt was a great summer!",
      "es": "¡Hola! Soy Martina. En las vacaciones de verano fui a la playa en Mar del Plata con mi familia. Fuimos en micro. Nadé en el mar todos los días y comí mucho helado. ¡Un día vi un cangrejo enorme! No fuimos a las montañas. ¡Fue un verano genial!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Escuchá a Martina y marcá ✓ lo que hizo.",
       "consigna_en": "Listen and tick.",
       "bloques": [
        {
         "t": "tick",
         "items": [
          {
           "ic": "beach",
           "txt": "beach"
          },
          {
           "ic": "bus",
           "txt": "bus"
          },
          {
           "ic": "swim",
           "txt": "swim"
          },
          {
           "ic": "icecream",
           "txt": "ice cream"
          },
          {
           "ic": "mountain",
           "txt": "mountains"
          },
          {
           "ic": "plane",
           "txt": "plane"
          },
          {
           "ic": "bike",
           "txt": "bike"
          },
          {
           "ic": "tent",
           "txt": "camping"
          }
         ]
        }
       ],
       "respuestas": [
        "✓ beach, bus, swim, ice cream. ✗ mountains, plane, bike, camping."
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá y completá con el verbo en pasado.",
       "consigna_en": "Complete with the past.",
       "bloques": [
        {
         "t": "frases",
         "items": [
          {
           "ic": "beach",
           "txt": "I ________ (go) to the beach."
          },
          {
           "ic": "bus",
           "txt": "We ________ (go) by bus."
          },
          {
           "ic": "swim",
           "txt": "I ________ (swim) in the sea."
          },
          {
           "ic": "icecream",
           "txt": "I ________ (eat) a lot of ice cream."
          },
          {
           "ic": "camera",
           "txt": "I ________ (see) a big crab."
          },
          {
           "ic": "sun",
           "txt": "It ________ (be) a great summer."
          }
         ]
        }
       ],
       "respuestas": [
        "went · went · swam · ate · saw · was"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Leé el texto. Marcá T o F y corregí lo falso.",
       "consigna_en": "True or false? Correct.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Hi! I'm Martina. In the summer holidays I went to the beach in Mar del Plata with my family. We went by bus. I swam in the sea every day and I ate a lot of ice cream. One day I saw a big crab! We didn't go to the mountains. It was a great summer!"
        },
        {
         "t": "vf",
         "corregir": true,
         "items": [
          "Martina went to the mountains.",
          "She travelled by plane.",
          "She ate ice cream.",
          "She saw a big fish."
         ]
        }
       ],
       "respuestas": [
        "F → She went to the beach. · F → She went by bus. · T · F → She saw a big crab."
       ]
      }
     ],
     "clase": {
      "objetivo": "Entender un relato de vacaciones en pasado (verbos irregulares).",
      "material": "Nada.",
      "arranque": [
       {
        "en": "In the summer holidays I went to…",
        "es": "Poné el audio. Antes: «¿A dónde fue y cómo viajó?». Escuchan para contestar."
       }
      ],
      "mostrar": [
       {
        "en": "go → went · swim → swam · eat → ate · see → saw · be → was",
        "es": "Tabla de 5 verbos en un rincón del pizarrón. Queda todo marzo."
       }
      ],
      "practicar": [
       {
        "en": "Did you go to the beach?",
        "es": "«Find someone who…»: cada uno busca un compañero que fue a la playa, que nadó, que comió helado. Con curso grande: por filas."
       },
       {
        "en": "Listen and complete.",
        "es": "Hoja 2 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "Where did you go in the summer?",
       "es": "¿A dónde fuiste en el verano? (vale «I stayed at home»).",
       "ok": "«I went to ___.» / «I stayed at home.»"
      },
      "error": {
       "que": "Dicen «I goed», «I swimmed».",
       "como": "Señalá la tabla del rincón sin decir nada: que se corrijan solos."
      }
     }
    },
    {
     "id": "g7-h3",
     "titulo_en": "Write about your holidays",
     "titulo_es": "Escribí sobre tus vacaciones",
     "audio": {
      "en": "Last summer I stayed at home in Tucumán.\nFirst, I visited my grandma.\nThen, I played football with my cousins every afternoon.\nI read two books and I watched a lot of films.\nFinally, in February, we went camping by the river.\nI had a lot of fun!",
      "es": "El verano pasado me quedé en casa en Tucumán. Primero, visité a mi abuela. Después, jugué al fútbol con mis primos todas las tardes. Leí dos libros y miré muchas películas. Por último, en febrero, fuimos a acampar al río. ¡Me divertí mucho!"
     },
     "niveles": [
      {
       "nombre": "Nivel 1 · Apoyo",
       "consigna_es": "Uní cada verbo con su pasado.",
       "consigna_en": "Match.",
       "bloques": [
        {
         "t": "unir",
         "izq": [
          {
           "txt": "go"
          },
          {
           "txt": "eat"
          },
          {
           "txt": "see"
          },
          {
           "txt": "swim"
          },
          {
           "txt": "have"
          },
          {
           "txt": "play"
          }
         ],
         "der": [
          "saw",
          "had",
          "went",
          "played",
          "swam",
          "ate"
         ]
        }
       ],
       "respuestas": [
        "go – went · eat – ate · see – saw · swim – swam · have – had · play – played"
       ]
      },
      {
       "nombre": "Nivel 2",
       "consigna_es": "Escuchá a Santi y ordená su relato del 1 al 6.",
       "consigna_en": "Listen and order.",
       "bloques": [
        {
         "t": "ordenar",
         "items": [
          "I read two books and I watched a lot of films.",
          "Last summer I stayed at home in Tucumán.",
          "I had a lot of fun!",
          "Then, I played football with my cousins every afternoon.",
          "Finally, in February, we went camping by the river.",
          "First, I visited my grandma."
         ]
        }
       ],
       "respuestas": [
        "I read… 4 · Last summer… 1 · I had a lot of fun 6 · Then… 3 · Finally… 5 · First… 2"
       ]
      },
      {
       "nombre": "Nivel 3 · Desafío",
       "consigna_es": "Escribí tus vacaciones (6-8 líneas).",
       "consigna_en": "Write about your holidays.",
       "bloques": [
        {
         "t": "texto",
         "txt": "Checklist: First… · Then… · Finally… · and · because · 4 verbos en pasado (went, played, visited, had…). Si no viajaste: «I stayed at home» también es una gran historia."
        },
        {
         "t": "lineas",
         "n": 8,
         "prompt": "Last summer I…"
        }
       ],
       "respuestas": [
        "Texto con First / Then / Finally y al menos 4 verbos en pasado bien escritos."
       ]
      }
     ],
     "clase": {
      "objetivo": "Escribir un relato corto en pasado con conectores de orden.",
      "material": "La tabla de verbos de la clase anterior.",
      "arranque": [
       {
        "en": "Last summer I stayed at home…",
        "es": "Poné el audio de Santi. Levantan la mano en cada First, Then, Finally."
       }
      ],
      "mostrar": [
       {
        "en": "First… Then… Finally…",
        "es": "Contá TUS vacaciones en 4 frases con esos conectores. Escribilas en el pizarrón como modelo."
       }
      ],
      "practicar": [
       {
        "en": "Tell your partner.",
        "es": "En parejas: se cuentan sus vacaciones en 4 frases antes de escribir (hablar primero ordena la escritura)."
       },
       {
        "en": "Write.",
        "es": "Hoja 3 en el nivel de cada uno."
       }
      ],
      "control": {
       "en": "What did you do first?",
       "es": "¿Qué hiciste primero?",
       "ok": "«First, I ___ (verbo en pasado).»"
      },
      "error": {
       "que": "Empiezan en pasado y siguen en presente («Then I play football»).",
       "como": "Que subrayen todos los verbos: cada uno tiene que terminar en -ed o estar en la tabla de irregulares."
      }
     }
    }
   ],
   "plan": [
    {
     "u": 1,
     "mes": "Marzo",
     "tema_en": "Hello, school!",
     "tema_es": "Hola, escuela",
     "frases": "I'm… I live in… I love… because… · I went to… I swam… · First… Then… Finally…",
     "vocabulario": "personal information · holidays · past simple (irregular)"
    },
    {
     "u": 2,
     "mes": "Abril",
     "tema_en": "Me and my family",
     "tema_es": "Yo y mi familia",
     "frases": "He's taller than… · She's the tallest in my family.",
     "vocabulario": "family · appearance · comparatives and superlatives"
    },
    {
     "u": 3,
     "mes": "Mayo",
     "tema_en": "What I wear and how I feel",
     "tema_es": "Ropa y cómo me siento",
     "frases": "What's the matter? · You should…",
     "vocabulario": "health · clothes · advice with should"
    },
    {
     "u": 4,
     "mes": "Junio",
     "tema_en": "Food!",
     "tema_es": "La comida",
     "frases": "I ate… yesterday. · We're going to cook…",
     "vocabulario": "food · past simple · going to"
    },
    {
     "u": 5,
     "mes": "Agosto",
     "tema_en": "My home, my town",
     "tema_es": "Mi casa, mi barrio",
     "frases": "How do I get to…? · We're going to visit…",
     "vocabulario": "town · directions · plans"
    },
    {
     "u": 6,
     "mes": "Septiembre",
     "tema_en": "Animals and nature",
     "tema_es": "Animales y naturaleza",
     "frases": "It's the biggest animal in… · We should…",
     "vocabulario": "animals · environment · superlatives"
    },
    {
     "u": 7,
     "mes": "Octubre",
     "tema_en": "Free time",
     "tema_es": "Tiempo libre",
     "frases": "I'm going to… this weekend. · I love / hate + -ing",
     "vocabulario": "hobbies · sports · -ing · going to"
    },
    {
     "u": 8,
     "mes": "Noviembre",
     "tema_en": "My day, my year",
     "tema_es": "Mi día, mi año",
     "frases": "What did you do this year? · Next year I'm going to…",
     "vocabulario": "review of the year · past + going to"
    }
   ]
  }
 ]
};
