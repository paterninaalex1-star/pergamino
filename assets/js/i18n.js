/* Translations are embedded here for file:// compatibility.
   JSON files in i18n/ are reference copies for server-based use. */

const TRANSLATIONS = {
  es: {
    nav: { inicio:"INICIO", ediciones:"EDICIONES", origen:"ORIGEN", donde:"DÓNDE ENCONTRARLA" },
    age_gate: {
      title:"¿Tienes 18 años o más?",
      yes:"Entrar", no:"Salir",
      disclaimer:"No selecciones esta opción si compartes el dispositivo con menores."
    },
    buy_modal: {
      title:"Próximamente disponible.",
      body:"Pergamino llega a Bruselas en los próximos meses. Déjanos tu correo y te avisamos.",
      email_placeholder:"tu@correo.com",
      cta:"Avísame",
      success:"Recibido. Te avisamos."
    },
    footer: {
      tagline:"Cerveza artesanal con Café Pergamino colombiano. Hecha en lotes pequeños.",
      col_pergamino:"Pergamino", col_idioma:"Idioma", col_legal:"Legal",
      links: {
        ediciones:"Ediciones", origen:"Origen",
        donde:"Dónde encontrarla", contacto:"Contacto",
        terminos:"Términos y condiciones", privacidad:"Política de privacidad",
        cookies:"Cookies", responsable:"Consumo responsable"
      },
      disclaimer:"El exceso de alcohol es perjudicial para la salud. Prohíbase el expendio de bebidas embriagantes a menores de edad.",
      copyright:"© Pergamino. Brewed with Colombian coffee, served in Brussels."
    },
    home: {
      hero: {
        title:"Cerveza artesanal con café colombiano.",
        subtitle:"Tres regiones cafeteras. Tres ediciones. Un mismo grano.",
        scroll:"Baja para ver las ediciones."
      },
      manifiesto: {
        h1:"No hicimos una cerveza para todo el mundo.",
        h2:"Hicimos la única cerveza con Café Pergamino colombiano.",
        body:"El pergamino es la capa más fina del grano de café. Es lo último que un cafetero retira antes de tostar. Nosotros decidimos no descartarla."
      },
      ediciones: {
        title:"Tres regiones. Tres ediciones.",
        p_region:"PEREIRA", p_edition:"Edición Dorada",
        p_body:"Café del Eje Cafetero. Cuerpo medio, café tostado, final limpio.",
        p_vol:"5.5% Alc. Vol. · 330 ml", p_cta:"Ver edición",
        h_region:"HUILA", h_edition:"Edición Café Crema",
        h_body:"Café del sur, dulce y suave. Cacao, leche tostada, final cremoso.",
        h_vol:"5.5% Alc. Vol. · 330 ml", h_cta:"Ver edición",
        s_region:"SIERRA NEVADA", s_edition:"Edición Reserve",
        s_body:"Café de alta montaña. Maltas oscuras, café concentrado, final largo.",
        s_vol:"5.5% Alc. Vol. · 330 ml", s_cta:"Ver edición"
      },
      teaser: {
        title:"¿Por qué llamamos así a una cerveza?",
        body:"El pergamino es una capa fina, casi traslúcida, que envuelve el grano de café hasta el momento del tostado. En el oficio cafetero tiene nombre. En el cervecero, no aparece en la receta. Aquí decidimos que sí.",
        cta:"Conocer el origen"
      },
      cierre: {
        title:"Pergamino vive en pocos lugares. Es a propósito.",
        body:"La encuentras en bares y tiendas seleccionadas de Bruselas. También puedes pedirla directamente.",
        cta_donde:"Ver dónde encontrarla", cta_pedir:"Pedir Pergamino"
      }
    },
    ediciones: {
      hero_title:"Tres regiones. Tres ediciones.",
      hero_body:"El mismo grano de café cambia de carácter según la tierra donde nace. Aquí cambia tres veces.",
      tbl_edition:"Edición", tbl_altitude:"Altitud del café",
      tbl_character:"Carácter", tbl_for:"Para empezar…",
      p_edition:"Dorada", p_altitude:"1.400 m", p_character:"Balanceado", p_for:"la noche",
      h_edition:"Café Crema", h_altitude:"1.700 m", h_character:"Suave", h_for:"la sobremesa",
      s_edition:"Reserve", s_altitude:"1.900 m", s_character:"Intenso", s_for:"la mesa",
      p_region:"PEREIRA", p_ed_label:"Edición Dorada",
      p_body:"El café del Eje Cafetero es el café que el mundo conoce cuando piensa en Colombia. Notas a caramelo y café tostado, cuerpo medio, final limpio. Si nunca has probado una cerveza con café, empieza por aquí.",
      p_lot:"5.5% Alc. Vol. · 330 ml · Lote PGN-250525", p_cta:"Ver edición completa",
      h_region:"HUILA", h_ed_label:"Edición Café Crema",
      h_body:"El sur de Colombia produce cafés más dulces, con notas a cacao y panela. Esta edición lo recoge: cuerpo cremoso, amargor bajo, final redondo. La que pides cuando ya pediste otra.",
      h_lot:"5.5% Alc. Vol. · 330 ml · Lote PGN-250525", h_cta:"Ver edición completa",
      s_region:"SIERRA NEVADA", s_ed_label:"Edición Reserve",
      s_body:"A 1.900 metros, en la montaña costera más alta del mundo, el café crece más lento y concentra más sabor. Esta edición lo lleva a la cerveza: maltas oscuras, café denso, final largo. Pensada para acompañar comida.",
      s_lot:"5.5% Alc. Vol. · 330 ml · Lote PGN-250525", s_cta:"Ver edición completa",
      cierre_text:"¿No sabes por cuál empezar?", cierre_cta:"Llévate las tres"
    },
    pereira: {
      region:"PEREIRA", edition:"Edición Dorada · Clásica", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Pedir Pergamino Pereira", cta_donde:"¿Dónde la encuentro?",
      region_title:"La región",
      region_body:"Pereira queda en el corazón del Eje Cafetero. Es la ciudad que da entrada al Paisaje Cultural Cafetero, declarado Patrimonio de la Humanidad por la UNESCO en 2011. A 1.400 metros sobre el nivel del mar, con suelos volcánicos, sus fincas producen el café que el mundo identifica con la palabra Colombia: equilibrado, sin extremos, fácil de reconocer.",
      cata_title:"Notas de cata",
      cata_aroma:"Aroma: Café tostado, caramelo, ligero toque a chocolate.",
      cata_sabor:"Sabor: Cuerpo medio. Malta caramelo y café Pergamino. Amargor bajo.",
      cata_final:"Final: Seco y limpio.",
      maridaje_title:"Maridaje sugerido",
      maridaje_body:"Quesos suaves, panadería de masa madre, charcutería ligera. También se sostiene sola.",
      ficha_title:"Ficha técnica",
      ficha_estilo:"Cerveza artesanal con café — basada en malta caramelo",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Agua, Malta de Cebada, Lúpulo, Café Pergamino Tostado",
      ficha_alergenos:"Contiene cebada (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Elaborada 25/05/2025 · Vence 25/05/2026",
      crosssell:"Si te gustó Pereira, prueba Huila (más suave) o Sierra Nevada (más intensa)."
    },
    huila: {
      region:"HUILA", edition:"Edición Café Crema · Suave", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Pedir Pergamino Huila", cta_donde:"¿Dónde la encuentro?",
      region_title:"La región",
      region_body:"Huila está al sur, donde el café se vuelve dulce. A 1.700 metros, en las laderas del macizo colombiano, las temperaturas más bajas obligan al grano a madurar lento. El resultado: cafés con notas a cacao, panela y fruta deshidratada, con menos amargor. Huila es hoy uno de los departamentos de café de especialidad más reconocidos de Colombia.",
      cata_title:"Notas de cata",
      cata_aroma:"Aroma: Cacao, leche tostada, café con leche.",
      cata_sabor:"Sabor: Cuerpo cremoso. Malta tostada y cacao. Amargor casi imperceptible.",
      cata_final:"Final: Suave, ligeramente dulce.",
      maridaje_title:"Maridaje sugerido",
      maridaje_body:"Postres no demasiado dulces, queso azul suave, frutos secos. También funciona después de la cena, sustituyendo al café.",
      ficha_title:"Ficha técnica",
      ficha_estilo:"Cerveza artesanal con café — basada en malta tostada",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Agua, Malta de Cebada, Lúpulo, Café Pergamino Tostado",
      ficha_alergenos:"Contiene cebada (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Elaborada 25/05/2025 · Vence 25/05/2026",
      crosssell:"Si te gustó Huila, prueba Pereira (más clásica) o Sierra Nevada (más intensa)."
    },
    sierra: {
      region:"SIERRA NEVADA", edition:"Edición Reserve · Premium", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Pedir Pergamino Sierra Nevada", cta_donde:"¿Dónde la encuentro?",
      region_title:"La región",
      region_body:"La Sierra Nevada de Santa Marta es la montaña costera más alta del mundo. A 1.900 metros, mirando al Caribe, el café crece en una de las regiones más biodiversas del planeta — territorio ancestral de los pueblos Kogui, Arhuaco, Wiwa y Kankuamo. La altura y la influencia marítima producen cafés con cuerpo denso, acidez marcada y final largo. Esta edición lleva ese carácter a la cerveza.",
      cata_title:"Notas de cata",
      cata_aroma:"Aroma: Café espresso, chocolate amargo, ciruela.",
      cata_sabor:"Sabor: Cuerpo profundo. Maltas oscuras y café concentrado. Notas de fruta deshidratada.",
      cata_final:"Final: Largo, persistente, amargor presente.",
      maridaje_title:"Maridaje sugerido",
      maridaje_body:"Carnes rojas, queso curado, chocolate negro 70%, postres densos. Pensada para acompañar comida, no para tomar sola.",
      ficha_title:"Ficha técnica",
      ficha_estilo:"Cerveza artesanal con café — basada en maltas oscuras",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Agua, Malta de Cebada, Lúpulo, Café Pergamino Tostado",
      ficha_alergenos:"Contiene cebada (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Elaborada 25/05/2025 · Vence 25/05/2026",
      crosssell:"Si te gustó Sierra Nevada, prueba Huila (más suave) o Pereira (más clásica)."
    },
    origen: {
      hero_title:"¿Por qué llamamos así a una cerveza?",
      que_es_title:"Qué es el pergamino",
      que_es_1:"En el café hay capas. La pulpa exterior, el mucílago dulce, la cáscara dura y, debajo de todo, una membrana fina, casi traslúcida, que envuelve el grano hasta el momento del tostado. Esa membrana se llama pergamino.",
      que_es_2:"Para un cafetero, retirar el pergamino es parte del oficio. Para un cervecero, ese nombre no aparece en la receta. Pergamino existe porque alguien decidió que esa capa también podía estar en una botella.",
      que_es_quote:"No reinventamos la cerveza. Reinventamos lo que entra en ella.",
      regiones_title:"Las tres regiones",
      regiones_intro:"El mismo grano cambia de carácter según dónde nace.",
      regiones_body:"Cada edición de Pergamino se elabora con café de una región distinta de Colombia. No es una decisión de marketing — es lo que pasa cuando un mismo proceso encuentra tres tierras diferentes.",
      p_title:"PEREIRA · Eje Cafetero",
      p_sub:"Departamento de Risaralda · 1.400 metros · Clima templado",
      p_body:"Pereira es la puerta del Paisaje Cultural Cafetero declarado Patrimonio de la Humanidad en 2011. En sus laderas volcánicas, el café produce tazas equilibradas, con notas a caramelo y café tostado clásico. Es el café que el mundo aprende a reconocer cuando aprende la palabra Colombia.",
      h_title:"HUILA · Sur de Colombia",
      h_sub:"Departamento del Huila · 1.700 metros · Clima frío-templado",
      h_body:"Huila es hoy uno de los departamentos de café de especialidad más premiados del país. Su altitud obliga al grano a madurar más despacio, lo que concentra azúcares y produce tazas con notas a cacao y panela. Menos amargor, más dulzura natural.",
      s_title:"SIERRA NEVADA · Caribe colombiano",
      s_sub:"Departamentos de Magdalena, Cesar y La Guajira · 1.900 metros · Influencia marítima",
      s_body:"La Sierra Nevada de Santa Marta es la montaña costera más alta del mundo y territorio ancestral de los pueblos indígenas Kogui, Arhuaco, Wiwa y Kankuamo. El café crece en la frontera entre montaña y mar, en una de las regiones más biodiversas del planeta. El resultado son cafés densos, con acidez marcada y final largo.",
      como_title:"Cómo se hace",
      paso1_title:"1. En la finca.",
      paso1_body:"El café se cosecha a mano, se procesa por vía húmeda y se seca al sol hasta llegar a su estado pergamino. Tostamos el grano en su región de origen, no en destino. La altitud y el agua donde creció siguen estando en la taza.",
      paso2_title:"2. En la cervecería.",
      paso2_body:"Cuatro ingredientes: agua, malta de cebada, lúpulo, café pergamino tostado. Fermentación lenta, sin pasteurización térmica intensiva, sin filtrado agresivo, sin aditivos. Cada lote pasa el tiempo que necesita.",
      paso3_title:"3. En la botella.",
      paso3_body:"Vidrio negro de 330 ml. El color de la botella protege la cerveza de la luz; el etiquetado se imprime sobre papel grabado para que la textura cuente lo mismo que el contenido.",
      colombia_title:"Colombia + Bélgica",
      colombia_body:"Colombia produce uno de los cafés con más reconocimiento del mundo. Bélgica produce una de las cervezas con más historia del mundo. Pergamino une las dos tradiciones en una sola botella sin pedirle a ninguna que renuncie a lo que la hace única.",
      cierre_quote:"El mejor sabor también vive en los detalles."
    },
    donde: {
      hero_title:"Pergamino vive en pocos lugares. Es a propósito.",
      hero_sub:"Distribución selectiva en Bruselas: bares craft, restaurantes y tiendas gourmet. O directamente en tu casa.",
      map_title:"En Bruselas",
      map_note:"Los puntos exactos se confirman en la próxima fase de distribución. Si quieres saber cuándo llega a tu zona, déjanos tu correo abajo.",
      tienda_title:"Pedir directamente",
      ind_title:"Botella individual",
      ind_body:"Elige la edición. 5.5% Alc. Vol. · 330 ml.",
      ind_price:"Desde €4,50", ind_cta:"Pedir",
      pack_title:"Pack 3 ediciones",
      pack_body:"Una de cada — Pereira, Huila, Sierra Nevada.",
      pack_price:"€14 – €18", pack_cta:"Pedir el pack",
      caja_title:"Caja de 6",
      caja_body:"Elige una edición o combina.",
      caja_price:"Desde €25", caja_cta:"Pedir caja",
      sug_title:"¿Tu bar todavía no la tiene?",
      sug_body:"Si tu lugar habitual no tiene Pergamino, podemos hablar con ellos.",
      sug_bar:"Nombre del bar / restaurante / tienda",
      sug_ciudad:"Ciudad o barrio",
      sug_correo:"Tu correo",
      sug_cta:"Enviar sugerencia",
      sug_success:"Recibido. Si hay match con nuestra distribución, te contamos.",
      pro_title:"Para profesionales",
      pro_body:"¿Tienes un bar, un restaurante o una tienda gourmet? Pergamino trabaja con puntos seleccionados en Bélgica.",
      pro_cta:"Escríbenos a hola@pergamino.beer",
      cierre:"Pergamino · Cerveza artesanal con Café Pergamino colombiano. Hecha en lotes pequeños, distribuida en Bruselas."
    }
  },

  fr: {
    nav: { inicio:"ACCUEIL", ediciones:"ÉDITIONS", origen:"ORIGINE", donde:"OÙ LA TROUVER" },
    age_gate: {
      title:"Avez-vous 18 ans ou plus ?",
      yes:"Entrer", no:"Quitter",
      disclaimer:"Ne sélectionnez pas cette option si vous partagez l'appareil avec des mineurs."
    },
    buy_modal: {
      title:"Bientôt disponible.",
      body:"Pergamino arrive à Bruxelles dans les prochains mois. Laissez votre e-mail et nous vous préviendrons.",
      email_placeholder:"votre@email.com",
      cta:"Me prévenir",
      success:"Reçu. Nous vous prévenons."
    },
    footer: {
      tagline:"Bière artisanale au café colombien. Brassée en petits lots.",
      col_pergamino:"Pergamino", col_idioma:"Langue", col_legal:"Légal",
      links: {
        ediciones:"Éditions", origen:"Origine",
        donde:"Où la trouver", contacto:"Contact",
        terminos:"Conditions générales", privacidad:"Politique de confidentialité",
        cookies:"Cookies", responsable:"Consommation responsable"
      },
      disclaimer:"L'abus d'alcool est dangereux pour la santé. À consommer avec modération.",
      copyright:"© Pergamino. Brewed with Colombian coffee, served in Brussels."
    },
    home: {
      hero: {
        title:"Bière artisanale au café colombien.",
        subtitle:"Trois régions caféières. Trois éditions. Un seul grain.",
        scroll:"Faites défiler pour voir les éditions."
      },
      manifiesto: {
        h1:"Nous n'avons pas fait une bière pour tout le monde.",
        h2:"Nous avons fait la seule bière au Café Pergamino colombien.",
        body:"Le pergamino est la couche la plus fine du grain de café. C'est la dernière que retire un torréfacteur avant de griller. Nous avons décidé de ne pas la jeter."
      },
      ediciones: {
        title:"Trois régions. Trois éditions.",
        p_region:"PEREIRA", p_edition:"Édition Dorée",
        p_body:"Café de l'Axe Cafetero. Corps moyen, café torréfié, finale nette.",
        p_vol:"5,5% Vol. · 330 ml", p_cta:"Voir l'édition",
        h_region:"HUILA", h_edition:"Édition Café Crème",
        h_body:"Café du sud, doux et sucré. Cacao, lait torréfié, finale crémeuse.",
        h_vol:"5,5% Vol. · 330 ml", h_cta:"Voir l'édition",
        s_region:"SIERRA NEVADA", s_edition:"Édition Reserve",
        s_body:"Café de haute montagne. Malts foncés, café concentré, finale longue.",
        s_vol:"5,5% Vol. · 330 ml", s_cta:"Voir l'édition"
      },
      teaser: {
        title:"Pourquoi ce nom pour une bière ?",
        body:"Le pergamino est une couche fine, presque translucide, qui enveloppe le grain de café jusqu'au moment de la torréfaction. Dans le métier du café, elle a un nom. Dans la brasserie, elle n'apparaît pas dans la recette. Ici, nous avons décidé que si.",
        cta:"Découvrir l'origine"
      },
      cierre: {
        title:"Pergamino ne vit qu'en peu d'endroits. C'est voulu.",
        body:"Vous la trouvez dans des bars et des boutiques sélectionnés à Bruxelles. Vous pouvez aussi la commander directement.",
        cta_donde:"Voir où la trouver", cta_pedir:"Commander Pergamino"
      }
    },
    ediciones: {
      hero_title:"Trois régions. Trois éditions.",
      hero_body:"Le même grain de café change de caractère selon la terre où il naît. Ici, il change trois fois.",
      tbl_edition:"Édition", tbl_altitude:"Altitude du café",
      tbl_character:"Caractère", tbl_for:"Pour commencer…",
      p_edition:"Dorée", p_altitude:"1 400 m", p_character:"Équilibré", p_for:"la soirée",
      h_edition:"Café Crème", h_altitude:"1 700 m", h_character:"Doux", h_for:"l'après-repas",
      s_edition:"Reserve", s_altitude:"1 900 m", s_character:"Intense", s_for:"la table",
      p_region:"PEREIRA", p_ed_label:"Édition Dorée",
      p_body:"Le café de l'Axe Cafetero est le café que le monde connaît quand il pense à la Colombie. Notes de caramel et de café torréfié, corps moyen, finale nette. Si vous n'avez jamais goûté une bière au café, commencez par ici.",
      p_lot:"5,5% Vol. · 330 ml · Lot PGN-250525", p_cta:"Voir l'édition complète",
      h_region:"HUILA", h_ed_label:"Édition Café Crème",
      h_body:"Le sud de la Colombie produit des cafés plus doux, avec des notes de cacao et de panela. Cette édition le recueille : corps crémeux, amertume faible, finale ronde. Celle qu'on commande quand on en a déjà pris une autre.",
      h_lot:"5,5% Vol. · 330 ml · Lot PGN-250525", h_cta:"Voir l'édition complète",
      s_region:"SIERRA NEVADA", s_ed_label:"Édition Reserve",
      s_body:"À 1 900 mètres, sur la montagne côtière la plus haute du monde, le café pousse plus lentement et concentre plus de saveur. Cette édition le traduit en bière : malts foncés, café dense, finale longue. Conçue pour accompagner un repas.",
      s_lot:"5,5% Vol. · 330 ml · Lot PGN-250525", s_cta:"Voir l'édition complète",
      cierre_text:"Vous ne savez pas par laquelle commencer ?", cierre_cta:"Prenez les trois"
    },
    pereira: {
      region:"PEREIRA", edition:"Édition Dorée · Classique", vol:"5,5% Vol. · 330 ml",
      cta_pedir:"Commander Pergamino Pereira", cta_donde:"Où la trouver ?",
      region_title:"La région",
      region_body:"Pereira est au cœur de l'Axe Cafetero. C'est la ville qui donne accès au Paysage Culturel Caféier, classé au Patrimoine Mondial de l'UNESCO en 2011. À 1 400 mètres d'altitude, avec des sols volcaniques, ses fermes produisent le café que le monde identifie au mot Colombie : équilibré, sans excès, facile à reconnaître.",
      cata_title:"Notes de dégustation",
      cata_aroma:"Arôme : Café torréfié, caramel, légère touche de chocolat.",
      cata_sabor:"Saveur : Corps moyen. Malt caramel et café Pergamino. Amertume faible.",
      cata_final:"Finale : Sèche et nette.",
      maridaje_title:"Accord mets suggéré",
      maridaje_body:"Fromages doux, boulangerie au levain, charcuterie légère. Se tient aussi seule.",
      ficha_title:"Fiche technique",
      ficha_estilo:"Bière artisanale au café — base malt caramel",
      ficha_alcohol:"5,5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Eau, Malt d'Orge, Houblon, Café Pergamino Torréfié",
      ficha_alergenos:"Contient de l'orge (gluten)", ficha_origen:"Colombie",
      ficha_lote:"PGN-250525 · Brassée 25/05/2025 · Expire 25/05/2026",
      crosssell:"Si vous avez aimé Pereira, essayez Huila (plus douce) ou Sierra Nevada (plus intense)."
    },
    huila: {
      region:"HUILA", edition:"Édition Café Crème · Douce", vol:"5,5% Vol. · 330 ml",
      cta_pedir:"Commander Pergamino Huila", cta_donde:"Où la trouver ?",
      region_title:"La région",
      region_body:"Huila est au sud, là où le café devient doux. À 1 700 mètres, sur les versants du massif colombien, les températures plus basses obligent le grain à mûrir lentement. Le résultat : des cafés aux notes de cacao, de panela et de fruits secs, avec moins d'amertume. Huila est aujourd'hui l'un des départements de café de spécialité les plus reconnus de Colombie.",
      cata_title:"Notes de dégustation",
      cata_aroma:"Arôme : Cacao, lait torréfié, café au lait.",
      cata_sabor:"Saveur : Corps crémeux. Malt torréfié et cacao. Amertume presque imperceptible.",
      cata_final:"Finale : Douce, légèrement sucrée.",
      maridaje_title:"Accord mets suggéré",
      maridaje_body:"Desserts pas trop sucrés, fromage bleu doux, fruits secs. Fonctionne aussi après le dîner, en substitut du café.",
      ficha_title:"Fiche technique",
      ficha_estilo:"Bière artisanale au café — base malt torréfié",
      ficha_alcohol:"5,5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Eau, Malt d'Orge, Houblon, Café Pergamino Torréfié",
      ficha_alergenos:"Contient de l'orge (gluten)", ficha_origen:"Colombie",
      ficha_lote:"PGN-250525 · Brassée 25/05/2025 · Expire 25/05/2026",
      crosssell:"Si vous avez aimé Huila, essayez Pereira (plus classique) ou Sierra Nevada (plus intense)."
    },
    sierra: {
      region:"SIERRA NEVADA", edition:"Édition Reserve · Premium", vol:"5,5% Vol. · 330 ml",
      cta_pedir:"Commander Pergamino Sierra Nevada", cta_donde:"Où la trouver ?",
      region_title:"La région",
      region_body:"La Sierra Nevada de Santa Marta est la montagne côtière la plus haute du monde. À 1 900 mètres, face aux Caraïbes, le café pousse dans l'une des régions les plus biodiverses du monde — territoire ancestral des peuples Kogui, Arhuaco, Wiwa et Kankuamo. L'altitude et l'influence maritime produisent des cafés denses, à l'acidité marquée et à la finale longue. Cette édition porte ce caractère dans la bière.",
      cata_title:"Notes de dégustation",
      cata_aroma:"Arôme : Café espresso, chocolat amer, prune.",
      cata_sabor:"Saveur : Corps profond. Malts foncés et café concentré. Notes de fruits secs.",
      cata_final:"Finale : Longue, persistante, amertume présente.",
      maridaje_title:"Accord mets suggéré",
      maridaje_body:"Viandes rouges, fromage affiné, chocolat noir 70 %, desserts denses. Conçue pour accompagner un repas, pas pour se boire seule.",
      ficha_title:"Fiche technique",
      ficha_estilo:"Bière artisanale au café — base malts foncés",
      ficha_alcohol:"5,5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Eau, Malt d'Orge, Houblon, Café Pergamino Torréfié",
      ficha_alergenos:"Contient de l'orge (gluten)", ficha_origen:"Colombie",
      ficha_lote:"PGN-250525 · Brassée 25/05/2025 · Expire 25/05/2026",
      crosssell:"Si vous avez aimé Sierra Nevada, essayez Huila (plus douce) ou Pereira (plus classique)."
    },
    origen: {
      hero_title:"Pourquoi ce nom pour une bière ?",
      que_es_title:"Qu'est-ce que le pergamino",
      que_es_1:"Dans le café, il y a des couches. La pulpe extérieure, le mucilage sucré, la coque dure et, sous tout cela, une membrane fine, presque translucide, qui enveloppe le grain jusqu'au moment de la torréfaction. Cette membrane s'appelle pergamino.",
      que_es_2:"Pour un caféiculteur, retirer le pergamino fait partie du métier. Pour un brasseur, ce nom n'apparaît pas dans la recette. Pergamino existe parce que quelqu'un a décidé que cette couche pouvait aussi se retrouver dans une bouteille.",
      que_es_quote:"Nous n'avons pas réinventé la bière. Nous avons réinventé ce qui y entre.",
      regiones_title:"Les trois régions",
      regiones_intro:"Le même grain change de caractère selon l'endroit où il naît.",
      regiones_body:"Chaque édition de Pergamino est élaborée avec du café d'une région différente de Colombie. Ce n'est pas une décision marketing — c'est ce qui se passe quand un même processus rencontre trois terres différentes.",
      p_title:"PEREIRA · Axe Cafetero",
      p_sub:"Département de Risaralda · 1 400 mètres · Climat tempéré",
      p_body:"Pereira est la porte du Paysage Culturel Caféier classé au Patrimoine Mondial en 2011. Sur ses versants volcaniques, le café produit des tasses équilibrées, aux notes de caramel et de café torréfié classique. C'est le café que le monde apprend à reconnaître quand il apprend le mot Colombie.",
      h_title:"HUILA · Sud de la Colombie",
      h_sub:"Département du Huila · 1 700 mètres · Climat froid-tempéré",
      h_body:"Huila est aujourd'hui l'un des départements de café de spécialité les plus primés du pays. Son altitude oblige le grain à mûrir plus lentement, ce qui concentre les sucres et produit des tasses aux notes de cacao et de panela. Moins d'amertume, plus de douceur naturelle.",
      s_title:"SIERRA NEVADA · Caraïbes colombiennes",
      s_sub:"Départements de Magdalena, Cesar et La Guajira · 1 900 mètres · Influence maritime",
      s_body:"La Sierra Nevada de Santa Marta est la montagne côtière la plus haute du monde et le territoire ancestral des peuples indigènes Kogui, Arhuaco, Wiwa et Kankuamo. Le café pousse à la frontière entre la montagne et la mer, dans l'une des régions les plus biodiverses du monde. Le résultat : des cafés denses, à l'acidité marquée et à la finale longue.",
      como_title:"Comment c'est fait",
      paso1_title:"1. À la ferme.",
      paso1_body:"Le café est récolté à la main, traité par voie humide et séché au soleil jusqu'à atteindre son état pergamino. Nous torréfions le grain dans sa région d'origine, pas à destination. L'altitude et l'eau où il a poussé restent dans la tasse.",
      paso2_title:"2. À la brasserie.",
      paso2_body:"Quatre ingrédients : eau, malt d'orge, houblon, café pergamino torréfié. Fermentation lente, sans pasteurisation thermique intensive, sans filtration agressive, sans additifs. Chaque lot prend le temps qu'il faut.",
      paso3_title:"3. Dans la bouteille.",
      paso3_body:"Verre noir de 330 ml. La couleur de la bouteille protège la bière de la lumière ; l'étiquetage est imprimé sur du papier gravé pour que la texture raconte autant que le contenu.",
      colombia_title:"Colombie + Belgique",
      colombia_body:"La Colombie produit l'un des cafés les plus reconnus du monde. La Belgique produit l'une des bières avec le plus d'histoire du monde. Pergamino unit les deux traditions dans une seule bouteille sans demander à aucune de renoncer à ce qui la rend unique.",
      cierre_quote:"Le meilleur goût vit aussi dans les détails."
    },
    donde: {
      hero_title:"Pergamino ne vit qu'en peu d'endroits. C'est voulu.",
      hero_sub:"Distribution sélective à Bruxelles : bars craft, restaurants et épiceries fines. Ou directement chez vous.",
      map_title:"À Bruxelles",
      map_note:"Les points exacts seront confirmés lors de la prochaine phase de distribution. Si vous voulez savoir quand elle arrive dans votre quartier, laissez votre e-mail ci-dessous.",
      tienda_title:"Commander directement",
      ind_title:"Bouteille individuelle",
      ind_body:"Choisissez l'édition. 5,5% Vol. · 330 ml.",
      ind_price:"À partir de €4,50", ind_cta:"Commander",
      pack_title:"Pack 3 éditions",
      pack_body:"Une de chaque — Pereira, Huila, Sierra Nevada.",
      pack_price:"€14 – €18", pack_cta:"Commander le pack",
      caja_title:"Caisse de 6",
      caja_body:"Choisissez une édition ou combinez.",
      caja_price:"À partir de €25", caja_cta:"Commander la caisse",
      sug_title:"Votre bar ne l'a pas encore ?",
      sug_body:"Si votre endroit habituel n'a pas Pergamino, nous pouvons leur parler.",
      sug_bar:"Nom du bar / restaurant / boutique",
      sug_ciudad:"Ville ou quartier",
      sug_correo:"Votre e-mail",
      sug_cta:"Envoyer la suggestion",
      sug_success:"Reçu. S'il y a une correspondance avec notre distribution, nous vous le disons.",
      pro_title:"Pour les professionnels",
      pro_body:"Vous avez un bar, un restaurant ou une épicerie fine ? Pergamino travaille avec des points sélectionnés en Belgique.",
      pro_cta:"Écrivez-nous à hola@pergamino.beer",
      cierre:"Pergamino · Bière artisanale au café colombien. Brassée en petits lots, distribuée à Bruxelles."
    }
  },

  en: {
    nav: { inicio:"HOME", ediciones:"EDITIONS", origen:"ORIGIN", donde:"WHERE TO FIND" },
    age_gate: {
      title:"Are you 18 or older?",
      yes:"Enter", no:"Leave",
      disclaimer:"Do not select this option if you share the device with minors."
    },
    buy_modal: {
      title:"Coming soon.",
      body:"Pergamino arrives in Brussels in the coming months. Leave your email and we'll let you know.",
      email_placeholder:"your@email.com",
      cta:"Notify me",
      success:"Got it. We'll be in touch."
    },
    footer: {
      tagline:"Craft beer with Colombian Pergamino coffee. Made in small batches.",
      col_pergamino:"Pergamino", col_idioma:"Language", col_legal:"Legal",
      links: {
        ediciones:"Editions", origen:"Origin",
        donde:"Where to find", contacto:"Contact",
        terminos:"Terms and conditions", privacidad:"Privacy policy",
        cookies:"Cookies", responsable:"Responsible drinking"
      },
      disclaimer:"Excessive alcohol consumption is harmful to health. Do not sell to minors.",
      copyright:"© Pergamino. Brewed with Colombian coffee, served in Brussels."
    },
    home: {
      hero: {
        title:"Craft beer with Colombian coffee.",
        subtitle:"Three coffee regions. Three editions. One grain.",
        scroll:"Scroll to see the editions."
      },
      manifiesto: {
        h1:"We didn't make a beer for everyone.",
        h2:"We made the only beer with Colombian Pergamino coffee.",
        body:"The pergamino is the thinnest layer of the coffee bean. It's the last thing a farmer removes before roasting. We decided not to discard it."
      },
      ediciones: {
        title:"Three regions. Three editions.",
        p_region:"PEREIRA", p_edition:"Golden Edition",
        p_body:"Coffee from the Coffee Axis. Medium body, roasted coffee, clean finish.",
        p_vol:"5.5% Alc. Vol. · 330 ml", p_cta:"View edition",
        h_region:"HUILA", h_edition:"Café Crema Edition",
        h_body:"Coffee from the south, sweet and smooth. Cocoa, toasted milk, creamy finish.",
        h_vol:"5.5% Alc. Vol. · 330 ml", h_cta:"View edition",
        s_region:"SIERRA NEVADA", s_edition:"Reserve Edition",
        s_body:"High-altitude coffee. Dark malts, concentrated coffee, long finish.",
        s_vol:"5.5% Alc. Vol. · 330 ml", s_cta:"View edition"
      },
      teaser: {
        title:"Why name a beer after this?",
        body:"The pergamino is a thin, almost translucent layer that wraps the coffee bean until the moment of roasting. In the coffee trade, it has a name. In brewing, it doesn't appear in the recipe. Here we decided it should.",
        cta:"Learn the origin"
      },
      cierre: {
        title:"Pergamino lives in few places. By design.",
        body:"Find it in selected bars and stores in Brussels. Or order it directly.",
        cta_donde:"See where to find it", cta_pedir:"Order Pergamino"
      }
    },
    ediciones: {
      hero_title:"Three regions. Three editions.",
      hero_body:"The same coffee bean changes character depending on the land where it grows. Here it changes three times.",
      tbl_edition:"Edition", tbl_altitude:"Coffee altitude",
      tbl_character:"Character", tbl_for:"Start with…",
      p_edition:"Golden", p_altitude:"1,400 m", p_character:"Balanced", p_for:"the evening",
      h_edition:"Café Crema", h_altitude:"1,700 m", h_character:"Smooth", h_for:"after dinner",
      s_edition:"Reserve", s_altitude:"1,900 m", s_character:"Intense", s_for:"the meal",
      p_region:"PEREIRA", p_ed_label:"Golden Edition",
      p_body:"Coffee from the Coffee Axis is the coffee the world knows when it thinks of Colombia. Notes of caramel and roasted coffee, medium body, clean finish. If you've never tried a coffee beer, start here.",
      p_lot:"5.5% Alc. Vol. · 330 ml · Batch PGN-250525", p_cta:"See full edition",
      h_region:"HUILA", h_ed_label:"Café Crema Edition",
      h_body:"Southern Colombia produces sweeter coffees, with notes of cocoa and panela. This edition captures that: creamy body, low bitterness, round finish. The one you order when you've already had one.",
      h_lot:"5.5% Alc. Vol. · 330 ml · Batch PGN-250525", h_cta:"See full edition",
      s_region:"SIERRA NEVADA", s_ed_label:"Reserve Edition",
      s_body:"At 1,900 meters, on the world's highest coastal mountain, coffee grows slower and concentrates more flavor. This edition brings it to beer: dark malts, dense coffee, long finish. Made to pair with food.",
      s_lot:"5.5% Alc. Vol. · 330 ml · Batch PGN-250525", s_cta:"See full edition",
      cierre_text:"Not sure which one to start with?", cierre_cta:"Take all three"
    },
    pereira: {
      region:"PEREIRA", edition:"Golden Edition · Classic", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Order Pergamino Pereira", cta_donde:"Where can I find it?",
      region_title:"The region",
      region_body:"Pereira sits at the heart of Colombia's Coffee Axis. It is the gateway to the Coffee Cultural Landscape, declared a UNESCO World Heritage Site in 2011. At 1,400 meters above sea level, with volcanic soils, its farms produce the coffee the world associates with the word Colombia: balanced, without extremes, easy to recognize.",
      cata_title:"Tasting notes",
      cata_aroma:"Aroma: Roasted coffee, caramel, slight hint of chocolate.",
      cata_sabor:"Flavor: Medium body. Caramel malt and Pergamino coffee. Low bitterness.",
      cata_final:"Finish: Dry and clean.",
      maridaje_title:"Suggested pairing",
      maridaje_body:"Soft cheeses, sourdough bread, light charcuterie. Holds its own alone too.",
      ficha_title:"Technical sheet",
      ficha_estilo:"Craft coffee beer — caramel malt base",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Water, Barley Malt, Hops, Roasted Pergamino Coffee",
      ficha_alergenos:"Contains barley (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Brewed 25/05/2025 · Best before 25/05/2026",
      crosssell:"If you liked Pereira, try Huila (smoother) or Sierra Nevada (more intense)."
    },
    huila: {
      region:"HUILA", edition:"Café Crema Edition · Smooth", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Order Pergamino Huila", cta_donde:"Where can I find it?",
      region_title:"The region",
      region_body:"Huila is in the south, where coffee turns sweet. At 1,700 meters, on the slopes of the Colombian massif, cooler temperatures force the bean to ripen slowly. The result: coffees with notes of cocoa, panela and dried fruit, with less bitterness. Huila is now one of Colombia's most acclaimed specialty coffee departments.",
      cata_title:"Tasting notes",
      cata_aroma:"Aroma: Cocoa, toasted milk, café au lait.",
      cata_sabor:"Flavor: Creamy body. Roasted malt and cocoa. Almost imperceptible bitterness.",
      cata_final:"Finish: Smooth, slightly sweet.",
      maridaje_title:"Suggested pairing",
      maridaje_body:"Not-too-sweet desserts, mild blue cheese, nuts. Also works after dinner as a coffee substitute.",
      ficha_title:"Technical sheet",
      ficha_estilo:"Craft coffee beer — roasted malt base",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Water, Barley Malt, Hops, Roasted Pergamino Coffee",
      ficha_alergenos:"Contains barley (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Brewed 25/05/2025 · Best before 25/05/2026",
      crosssell:"If you liked Huila, try Pereira (more classic) or Sierra Nevada (more intense)."
    },
    sierra: {
      region:"SIERRA NEVADA", edition:"Reserve Edition · Premium", vol:"5.5% Alc. Vol. · 330 ml",
      cta_pedir:"Order Pergamino Sierra Nevada", cta_donde:"Where can I find it?",
      region_title:"The region",
      region_body:"The Sierra Nevada de Santa Marta is the world's highest coastal mountain. At 1,900 meters, facing the Caribbean, coffee grows in one of the most biodiverse regions on the planet — ancestral territory of the Kogui, Arhuaco, Wiwa and Kankuamo peoples. The altitude and maritime influence produce dense coffees with marked acidity and a long finish. This edition brings that character to beer.",
      cata_title:"Tasting notes",
      cata_aroma:"Aroma: Espresso coffee, dark chocolate, plum.",
      cata_sabor:"Flavor: Deep body. Dark malts and concentrated coffee. Dried fruit notes.",
      cata_final:"Finish: Long, persistent, present bitterness.",
      maridaje_title:"Suggested pairing",
      maridaje_body:"Red meats, aged cheese, 70% dark chocolate, dense desserts. Made to pair with food, not to drink alone.",
      ficha_title:"Technical sheet",
      ficha_estilo:"Craft coffee beer — dark malt base",
      ficha_alcohol:"5.5% Vol.", ficha_contenido:"330 ml",
      ficha_ingredientes:"Water, Barley Malt, Hops, Roasted Pergamino Coffee",
      ficha_alergenos:"Contains barley (gluten)", ficha_origen:"Colombia",
      ficha_lote:"PGN-250525 · Brewed 25/05/2025 · Best before 25/05/2026",
      crosssell:"If you liked Sierra Nevada, try Huila (smoother) or Pereira (more classic)."
    },
    origen: {
      hero_title:"Why name a beer after this?",
      que_es_title:"What is the pergamino",
      que_es_1:"Inside coffee there are layers. The outer pulp, the sweet mucilage, the hard shell and, beneath it all, a thin, almost translucent membrane that wraps the bean until the moment of roasting. That membrane is called pergamino.",
      que_es_2:"For a coffee farmer, removing the pergamino is part of the craft. For a brewer, that name doesn't appear in the recipe. Pergamino exists because someone decided that layer could also be in a bottle.",
      que_es_quote:"We didn't reinvent beer. We reinvented what goes into it.",
      regiones_title:"The three regions",
      regiones_intro:"The same grain changes character depending on where it's born.",
      regiones_body:"Each edition of Pergamino is made with coffee from a different region of Colombia. It's not a marketing decision — it's what happens when the same process meets three different soils.",
      p_title:"PEREIRA · Coffee Axis",
      p_sub:"Risaralda Department · 1,400 meters · Temperate climate",
      p_body:"Pereira is the gateway to the Coffee Cultural Landscape declared a World Heritage Site in 2011. On its volcanic slopes, coffee produces balanced cups, with notes of caramel and classic roasted coffee. It's the coffee the world learns to recognize when it learns the word Colombia.",
      h_title:"HUILA · Southern Colombia",
      h_sub:"Huila Department · 1,700 meters · Cool-temperate climate",
      h_body:"Huila is now one of the country's most awarded specialty coffee departments. Its altitude forces the bean to ripen more slowly, which concentrates sugars and produces cups with notes of cocoa and panela. Less bitterness, more natural sweetness.",
      s_title:"SIERRA NEVADA · Colombian Caribbean",
      s_sub:"Departments of Magdalena, Cesar and La Guajira · 1,900 meters · Maritime influence",
      s_body:"The Sierra Nevada de Santa Marta is the world's highest coastal mountain and ancestral territory of the indigenous Kogui, Arhuaco, Wiwa and Kankuamo peoples. Coffee grows at the frontier between mountain and sea, in one of the most biodiverse regions on the planet. The result: dense coffees with marked acidity and a long finish.",
      como_title:"How it's made",
      paso1_title:"1. At the farm.",
      paso1_body:"Coffee is hand-picked, wet-processed and sun-dried until it reaches its pergamino state. We roast the bean in its region of origin, not at destination. The altitude and water where it grew remain in the cup.",
      paso2_title:"2. At the brewery.",
      paso2_body:"Four ingredients: water, barley malt, hops, roasted pergamino coffee. Slow fermentation, no intensive heat pasteurization, no aggressive filtering, no additives. Each batch takes the time it needs.",
      paso3_title:"3. In the bottle.",
      paso3_body:"330 ml black glass. The bottle's color protects the beer from light; the labeling is printed on engraved paper so the texture tells as much as the contents.",
      colombia_title:"Colombia + Belgium",
      colombia_body:"Colombia produces one of the world's most recognized coffees. Belgium produces one of the world's most historic beers. Pergamino joins both traditions in a single bottle without asking either to give up what makes it unique.",
      cierre_quote:"The best flavor also lives in the details."
    },
    donde: {
      hero_title:"Pergamino lives in few places. By design.",
      hero_sub:"Selective distribution in Brussels: craft bars, restaurants and gourmet stores. Or directly to your door.",
      map_title:"In Brussels",
      map_note:"Exact locations will be confirmed in the next distribution phase. If you want to know when it reaches your area, leave your email below.",
      tienda_title:"Order directly",
      ind_title:"Single bottle",
      ind_body:"Choose the edition. 5.5% Alc. Vol. · 330 ml.",
      ind_price:"From €4.50", ind_cta:"Order",
      pack_title:"3-edition pack",
      pack_body:"One of each — Pereira, Huila, Sierra Nevada.",
      pack_price:"€14 – €18", pack_cta:"Order the pack",
      caja_title:"Box of 6",
      caja_body:"Choose one edition or mix.",
      caja_price:"From €25", caja_cta:"Order box",
      sug_title:"Your bar doesn't carry it yet?",
      sug_body:"If your usual spot doesn't have Pergamino, we can reach out to them.",
      sug_bar:"Bar / restaurant / store name",
      sug_ciudad:"City or neighborhood",
      sug_correo:"Your email",
      sug_cta:"Send suggestion",
      sug_success:"Got it. If there's a match with our distribution, we'll let you know.",
      pro_title:"For trade",
      pro_body:"Do you run a bar, restaurant or gourmet store? Pergamino works with selected venues in Belgium.",
      pro_cta:"Write to us at hola@pergamino.beer",
      cierre:"Pergamino · Craft beer with Colombian Pergamino coffee. Made in small batches, distributed in Brussels."
    }
  }
};

/* ===== i18n engine ===== */
let currentLang = localStorage.getItem('pgn_lang') || 'es';

function get(path) {
  return path.split('.').reduce((o, k) => (o ? o[k] : undefined), TRANSLATIONS[currentLang]);
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = get(el.getAttribute('data-i18n'));
    if (val == null) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else {
      el.textContent = val;
    }
  });
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active-lang', btn.dataset.lang === currentLang);
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('pgn_lang', lang);
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  applyTranslations();
});
