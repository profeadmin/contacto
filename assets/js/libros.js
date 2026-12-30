const books = [
  {
    "title": "Explicación de la gestión organizacional",
    "author": "Business Explained",
    "area": "Administración",
    "id": "12pvJ-uCMhDJX3EG0RYqQHO1coBoVnbxj"
  },
  {
    "title": "Organización de empresas. Análisis, diseño y estructura",
    "author": "Enrique Benjamín Franklin",
    "area": "Administración",
    "id": "1yMupb3O86LxSFyxgZHS-Ar-Q8PRvA4Vi"
  },
  {
    "title": "Metodología de la investigación cuantitativa, cualitativa y redacción de la tesis",
    "author": "Humberto Ñaupas Paitán y otros",
    "area": "Investigación",
    "id": "1ZfFjvPt2zT_SGdruT6p7549EzupGDp1V"
  },
  {
    "title": "Administración estratégica · 8.ª ed.",
    "author": "Charles W. L. Hill y Gareth R. Jones",
    "area": "Estrategia",
    "id": "1MAjtLAWqPfBSWmOyLeVlTOJWMl8E_JC4"
  },
  {
    "title": "Sociología de las organizaciones. Programa 2013",
    "author": "María Laura Pagani y Matías Eugenio Manuele",
    "area": "Talento humano",
    "id": "1JwHSZ3ONBFfb-iKZswHzYDOGrkSWJ_u1"
  },
  {
    "title": "Administración de operaciones. Procesos y cadenas de valor",
    "author": "Lee J. Krajewski, Larry P. Ritzman y Manoj K. Malhotra",
    "area": "Operaciones y calidad",
    "id": "1R65o-x0dba8ojYg0PTscVUukkStvR21r"
  },
  {
    "title": "Desarrollo organizacional. Principios y aplicaciones",
    "author": "Rafael Guízar Montúfar",
    "area": "Talento humano",
    "id": "10_gCA89_K3Ri_4vde-6Qa4irSFVdA_ZU"
  },
  {
    "title": "Auditoría administrativa · 2.ª ed.",
    "author": "Enrique Benjamín Franklin",
    "area": "Administración",
    "id": "18EQnB1Xi6JoYAb8P34kzFjbBQL4gpWbW"
  },
  {
    "title": "Administración de recursos humanos. El capital humano de las empresas",
    "author": "William B. Werther y Keith Davis",
    "area": "Talento humano",
    "id": "13Z9Fsr41cr5zS6fTaD1jLLdCch_9npye"
  },
  {
    "title": "Sistemas de información gerencial · 14.ª ed.",
    "author": "Kenneth C. Laudon y Jane P. Laudon",
    "area": "Administración",
    "id": "1cfDjRhHwa-T9hGsUnm3meJ8JZqB8FHhu"
  },
  {
    "title": "La gerencia integral",
    "author": "Jean-Paul Sallenave",
    "area": "Estrategia",
    "id": "1nMAH2cIi82RF6Ja3PAWDEtR_7BpH4vmu"
  },
  {
    "title": "Curvas de aprendizaje. Unidad 5",
    "author": "Autor por confirmar",
    "area": "Operaciones y calidad",
    "id": "1dmlJCb3MKo1od7rDCmHJ0Dvq7fskrnS9"
  },
  {
    "title": "Niveles organizacionales y tramos de control",
    "author": "Carmen Elena Linares y otros",
    "area": "Administración",
    "id": "1WhUD1XADlbb414pILQNIn9P0mPM5Kv3I"
  },
  {
    "title": "Guía de acompañamiento. Planes de estudios por competencias",
    "author": "Ministerio de Educación del Perú",
    "area": "Talento humano",
    "id": "1ukE9ci41NiWgyFaPcEwd0XkxnEhnLCmD"
  },
  {
    "title": "Manual de desarrollo de competencias",
    "author": "EUSA",
    "area": "Talento humano",
    "id": "1X56imCokZkKW-hplcuyrmRaQQv82oCKZ"
  },
  {
    "title": "25 preguntas típicas en una entrevista de trabajo",
    "author": "Bolsa de Trabajo UV",
    "area": "Talento humano",
    "id": "1RVdIqWT1LeULMdHSQJNYS6vDbNXMGgIc"
  },
  {
    "title": "Catálogo de competencias transversales",
    "author": "Universidad del País Vasco (UPV/EHU)",
    "area": "Talento humano",
    "id": "1mGCiBBCqGOP6f8-JTrHhHpsXhaDpaEDv"
  },
  {
    "title": "Shopper marketing. Estrategias de mercado",
    "author": "Georg August Krentzel",
    "area": "Marketing",
    "id": "1_Bzy2d6A1E9S3E1KjIJ4qqnWJBaCQD0p",
    "copies": [
      "16fA-Y_jpNTnhcwB_-5A6tOkL_GAdu8ZH"
    ]
  },
  {
    "title": "Shopper marketing. A nova estratégia integrada de marketing",
    "author": "Rafael D’Andrea, Matheus Alberto Cônsoli y Leandro Angotti Guissoni",
    "area": "Marketing",
    "id": "1CtBBPlv2vU8BgbduPPq1iVT7q9KeTb2H",
    "copies": [
      "1ac2JZZuRR8daIKqiK4vajhV98-nhUwrv"
    ]
  },
  {
    "title": "Shopper marketing",
    "author": "Anuor Aguilar",
    "area": "Marketing",
    "id": "1p5qyP8C0xZuSs9Brdvb5LmdfA69mYBwD",
    "copies": [
      "1eQRxjpVLRZmGIazSSQ6GXeLSH3LkMjDa"
    ]
  },
  {
    "title": "Marketing 5.0. Technology for Humanity",
    "author": "Philip Kotler, Hermawan Kartajaya e Iwan Setiawan",
    "area": "Marketing",
    "id": "1imqKwiU7hwgFab-Xsss1geNLOdHp_XvE",
    "copies": [
      "1T8ZwlGRfIBMwu-YXYwvW4LUnELvhweBN"
    ]
  },
  {
    "title": "De cliente a fanático",
    "author": "Anuor Aguilar",
    "area": "Marketing",
    "id": "1Ic2XqyvGZXscoveHdwgAdWRkhJaV3FTE",
    "copies": [
      "18SIritFOM2tPOHO8rux-j-Lpe53R9DZ6"
    ]
  },
  {
    "title": "Microeconomía. Versión para Latinoamérica",
    "author": "Michael Parkin y Eduardo Loría",
    "area": "Economía",
    "id": "1P_ChDbNmBwCZMVoOpQXxbDTiYrXTCxL1"
  },
  {
    "title": "El emprendedor de éxito",
    "author": "Rafael Alcaraz Rodríguez",
    "area": "Estrategia",
    "id": "1nBDZmrmAfozGE2W5IHSKOiOahbtFF0iy"
  },
  {
    "title": "Reglamento de trabajos de graduación",
    "author": "Universidad Mariano Gálvez de Guatemala",
    "area": "Investigación",
    "id": "1mrvlttI9FAAAbmpg0MVy3po73h63ePaq"
  },
  {
    "title": "Principios de administración de recursos humanos",
    "author": "Secretaría de Seguridad Pública",
    "area": "Talento humano",
    "id": "14goZinW1708zlp0L5bj92i5te9sbuNYM"
  },
  {
    "title": "Planeación. Administración turística",
    "author": "Juliana Torres",
    "area": "Administración",
    "id": "1NA-omDxbJwEaI6-K7GS745ciaEKUffj6",
    "format": "PPT"
  },
  {
    "title": "Manual de administración de empresas",
    "author": "Autor por confirmar",
    "area": "Administración",
    "id": "1o-d6UnlCV3_aytYx92d9Vqc1TM7fr9BV"
  },
  {
    "title": "Inferencia estadística para economía y administración de empresas",
    "author": "José M. Casas Sánchez",
    "area": "Matemáticas y estadística",
    "id": "1IVA8-t5ZmSqNWB3gAehYfsAZr6P_vl4o"
  },
  {
    "title": "Fundamentos de administración. Parte 2",
    "author": "Autor por confirmar",
    "area": "Administración",
    "id": "1mCI_7NIrax0a9OdlDs5CAclYGTjcueTf"
  },
  {
    "title": "Administración financiera II",
    "author": "Dacio Villarreal Samaniego",
    "area": "Finanzas",
    "id": "13C325pFW5CEfuihiJVYwzS5l-fuYJlTJ"
  },
  {
    "title": "Administración · archivo 1",
    "author": "Stephen P. Robbins",
    "area": "Administración",
    "id": "1svbZn0-vRiSmaEcLBUIRd2uQSoDrCV6o",
    "textCover": true
  },
  {
    "title": "Administración. Un enfoque basado en competencias · capítulos 1 y 2",
    "author": "Don Hellriegel, Susan E. Jackson y John W. Slocum",
    "area": "Administración",
    "id": "1nyyEaYN3tv1fwxZCML2FNF3o6_IgFL6a",
    "textCover": true
  },
  {
    "title": "Administración. Una perspectiva global",
    "author": "Harold Koontz y Heinz Weihrich",
    "area": "Administración",
    "id": "1ZNkelmOt6sXDaS3H31U5DmWEjo-n4nlZ"
  },
  {
    "title": "Administración · archivo 2",
    "author": "Stephen P. Robbins",
    "area": "Administración",
    "id": "1EE3Wm7CS4jC5VwD5CNl5zCbmHGyqoP9A",
    "textCover": true
  },
  {
    "title": "Administración financiera. PERLAS para directivos",
    "author": "Consejo Mundial de Cooperativas de Crédito",
    "area": "Finanzas",
    "id": "1ZGihV6xymmGrX1_1LI8UGS9kEgh3wCAt"
  },
  {
    "title": "Administración contemporánea",
    "author": "Gareth R. Jones y Jennifer M. George",
    "area": "Administración",
    "id": "1VWeirusy6LNOilgsdHjohh9K6PYKll2f",
    "textCover": true
  },
  {
    "title": "Administración exitosa de proyectos",
    "author": "Jack Gido y James P. Clements",
    "area": "Estrategia",
    "id": "1ImoylotXEVNx_ZQDCea0JXHfwiIel0jP"
  },
  {
    "title": "Administración estratégica y análisis competitivo de Michael Porter",
    "author": "Universidad Autónoma del Estado de México",
    "area": "Estrategia",
    "id": "1PR6ZWDS3QDPnV5-u3OKF3enpNtzOHMc_"
  },
  {
    "title": "Administración del estado. Aplicaciones y sesiones web",
    "author": "Autor por confirmar",
    "area": "Sistemas de información",
    "id": "1Xgh24ssJFgDNAFKC3npYkUaUSw9t3dtp"
  },
  {
    "title": "Administración de producción y operaciones",
    "author": "Norman Gaither y Greg Frazier",
    "area": "Operaciones y calidad",
    "id": "14Lr1g8KLiPw5etp50B_0MqqUmersGsbu"
  },
  {
    "title": "Administración de empresas y organización de la producción",
    "author": "Universidad de Jaén",
    "area": "Operaciones y calidad",
    "id": "1ZO-CuTP-S5LLVbfqt9IC72WxRO7RTaXt"
  },
  {
    "title": "Administración. Teoría, proceso y práctica · 3.ª ed.",
    "author": "Idalberto Chiavenato",
    "area": "Administración",
    "id": "1moaUoe_rGZE5iW2GbwsuMFHXKdxiAUE_"
  },
  {
    "title": "Manual de prácticas de administración pecuaria",
    "author": "Iliana del Carmen Daniel Rentería",
    "area": "Administración",
    "id": "1k9kjax6NjDtpGwODoq0yhpjHCjK_m4js"
  },
  {
    "title": "Dirección de marketing. Gestión estratégica y operativa del mercado",
    "author": "Jean-Jacques Lambin, Carlo Gallucci y Carlos Sicurello",
    "area": "Marketing",
    "id": "1ey_MK1iAqQTwZogbu8bQjhqKdRf8TTMC"
  },
  {
    "title": "Gestión empresarial para agronegocios",
    "author": "Universidad Católica Santo Toribio de Mogrovejo",
    "area": "Administración",
    "id": "13rsgmC8No5AlMvbcVQepKE_3ZUa3gOhK"
  },
  {
    "title": "Negocios internacionales. Competencia en el mercado global",
    "author": "Charles W. L. Hill",
    "area": "Negocios internacionales",
    "id": "1FVa8vWqDo8u9X-cVZi9H3aCaDDLk2PUU"
  },
  {
    "title": "Comercio exterior en Colombia. Política, instituciones, costos y resultados",
    "author": "Jorge García García, Enrique Montes Uribe y Javier Giraldo Salazar (editores)",
    "area": "Negocios internacionales",
    "id": "1xaHEvbFz7ZekEGZccVp9Zpu5MOT4IFyH"
  },
  {
    "title": "La administración pública",
    "author": "Allan R. Brewer-Carías",
    "area": "Administración pública",
    "id": "1vhIK-znX9RGKqTH3yHBDAQB6-LuyJQrx"
  },
  {
    "title": "Fundamentos de ingeniería industrial",
    "author": "Constanza Montoya Restrepo",
    "area": "Operaciones y calidad",
    "id": "1wwfkdUiYav_Ufm7pfjj90mgcYq5VaHnO"
  },
  {
    "title": "Administración básica I",
    "author": "Arturo Díaz Alonso",
    "area": "Administración",
    "id": "18E-TGF1-W3iBhjzgO-cE7Ffr1BH8ghNg"
  },
  {
    "title": "Matemáticas para administración y economía",
    "author": "Ernest F. Haeussler Jr., Richard S. Paul y Richard J. Wood",
    "area": "Matemáticas y estadística",
    "id": "1Ve89IJqdmj2QCZvEie3Es1_j-GSa_TI3"
  },
  {
    "title": "Contabilidad básica general. Libro I",
    "author": "Sara Inés Ayala Cárdenas y Guillermo Fino Serrano",
    "area": "Finanzas",
    "id": "15-JmFZ9g7jqIQcvxpyqWPh7H_bf8zpRA"
  },
  {
    "title": "Economía. Principios y aplicaciones",
    "author": "Francisco Mochón y Víctor Beker",
    "area": "Economía",
    "id": "1kJ6tqbX016qzD9c3g3Rf0ZxAgzewWjsc"
  },
  {
    "title": "Estrategia de marketing",
    "author": "O. C. Ferrell y Michael D. Hartline",
    "area": "Marketing",
    "id": "1g-roYcFKfuusAhlJZ3LHe1vvSANgrITY"
  },
  {
    "title": "Administración de recursos humanos. Enfoque latinoamericano",
    "author": "Gary Dessler y Ricardo Varela",
    "area": "Talento humano",
    "id": "1AjDn03k1aJ1IfNiRTDrnht4oOZj_uDdQ"
  },
  {
    "title": "Administración · 10.ª ed.",
    "author": "Stephen P. Robbins y Mary Coulter",
    "area": "Administración",
    "id": "1rxspnM7SkYyNKT9VI5QtWq468p8xt_tY",
    "copies": [
      "1DrvcpfhMsPEavxmUCNtyaA_W3yGD1He5"
    ]
  },
  {
    "title": "Administración y gerencia en salud",
    "author": "Viviana Paola Patiño Zambrano y otros",
    "area": "Administración",
    "id": "1GJSj6z8jTjxy2EQUpo89rTARdMhzst4j"
  },
  {
    "title": "Administración moderna",
    "author": "Agustín Reyes Ponce",
    "area": "Administración",
    "id": "14hdUdvglZ5cSmBY41ZE_zrTxdeIZjp7f",
    "cover": "assets/portadas/reyes.jpg",
    "copies": [
      "1c77EXYvvZRXlAiG5mFziZtSrPvQk1-Ma"
    ]
  },
  {
    "title": "Administración de los sistemas de información",
    "author": "Effy Oz",
    "area": "Administración",
    "id": "1ZYtP4_gQTkZzG26V1-9aT9c_zWzKiwCk"
  },
  {
    "title": "La gestión del conocimiento",
    "author": "Daisy Yolima Farfán Buitrago y Manuel Alfonso Garzón Castrillón",
    "area": "Talento humano",
    "id": "1jXQKDrdIW-ytl9X9gwlM40JabtL62yDr"
  },
  {
    "title": "Administración de recursos humanos · 5.ª ed.",
    "author": "Idalberto Chiavenato",
    "area": "Talento humano",
    "id": "1eNDCyQFuIXE_KG0uXOtZljVL2jtoeJJ7",
    "copies": [
      "150RZErERUWhWnG_Oi4Gt_yFAHErUSSUr",
      "1rAR68qV44BXlTTyGNVkshAUsgiE1iDiF"
    ]
  },
  {
    "title": "Contabilidad básica · 4.ª ed.",
    "author": "Joaquín A. Moreno Fernández",
    "area": "Finanzas",
    "id": "1o0ZyW5XFZ5Uf6GJcVcyG5Zz36sbRWnVg"
  },
  {
    "title": "Diseño y evaluación de proyectos. Una herramienta para el fortalecimiento institucional",
    "author": "Nelson Ortiz Pinilla",
    "area": "Estrategia",
    "id": "1YFKWfTVu8IFkau-vv8Hir5Dqz89m4eyp"
  },
  {
    "title": "Guía práctica del benchmarking",
    "author": "Antonio Valls Roig",
    "area": "Estrategia",
    "id": "1bkp8ymmB1CpQpw4gLzefUc5VAW4YCJzy"
  },
  {
    "title": "Economía I",
    "author": "Universidad Nacional Autónoma de Nicaragua",
    "area": "Economía",
    "id": "1oovxF47cz8TSZmdQWQhuFdOvRk3I_tyY"
  },
  {
    "title": "Estadística aplicada a los negocios y la economía",
    "author": "Douglas Lind, William Marchal y Samuel Wathen",
    "area": "Matemáticas y estadística",
    "id": "10QCoy2k8fGiUDLuTQ4gXuLS5n5_t1jg_"
  },
  {
    "title": "Estadística para administración y economía · 10.ª ed.",
    "author": "David Anderson, Dennis Sweeney y Thomas Williams",
    "area": "Matemáticas y estadística",
    "id": "1vTPfCEVpnUQs-BfgCRhTrYgWOckhm5k6"
  },
  {
    "title": "Estadística para administración y dirección de empresas",
    "author": "Ángel Muñoz Alamillos, Juan Antonio Vicente Virseda y Azahara Muñoz Martínez",
    "area": "Matemáticas y estadística",
    "id": "1LS7IigEm9gI3sNtO8uYCciOq3BLj0Gbb"
  },
  {
    "title": "Estadística para administración y economía · 7.ª ed.",
    "author": "Richard I. Levin y David S. Rubin",
    "area": "Matemáticas y estadística",
    "id": "1jbaMz8-GHKBL7-EsiwNBIApcjbxmZGZr"
  },
  {
    "title": "Estrategia y planificación estratégica",
    "author": "Luis Castellanos",
    "area": "Estrategia",
    "id": "1hjXgKxw0oiBDWB9SGiGGZSFZkns74zvt"
  },
  {
    "title": "Evaluación organizacional. Marco para mejorar el desempeño",
    "author": "Charles Lusthaus y otros",
    "area": "Estrategia",
    "id": "1hQ3SCT_M7HYVPY21AfHCLfhhVrOqm6r_"
  },
  {
    "title": "Fundamentos de marketing · 14.ª ed.",
    "author": "William Stanton, Michael Etzel y Bruce Walker",
    "area": "Marketing",
    "id": "1kOM3A1cJ5TDLcc2Rf0pK8LrLLX10512H"
  },
  {
    "title": "Fundamentos de economía",
    "author": "Marcela Astudillo Moya",
    "area": "Economía",
    "id": "197RmxuIpG5MHZw6usa6vgef6-N-LcQrZ"
  },
  {
    "title": "Guía integral de administración pública en Colombia",
    "author": "Carlos Alberto Cano Plata",
    "area": "Administración pública",
    "id": "1UVMfabwXIHeSPi5-zU3s4ZqQieLNZuHU"
  },
  {
    "title": "Introducción a la investigación de operaciones · 9.ª ed.",
    "author": "Frederick S. Hillier y Gerald J. Lieberman",
    "area": "Operaciones y calidad",
    "id": "1sTl4f_S8Sk-xHEJQeE7scPaEJrddNRsm"
  },
  {
    "title": "Introducción a la administración de las organizaciones",
    "author": "César A. Bernal Torres",
    "area": "Administración",
    "id": "1-tEMy1feeoMn950M7WQOeQ6VufVKRSMS"
  },
  {
    "title": "Introducción a la gestión y administración en las organizaciones",
    "author": "Federico Marco y Héctor Aníbal Loguzzo",
    "area": "Administración",
    "id": "1nTRUkwbJd9i2GaMNWnzGJH6NU5TrMafV"
  },
  {
    "title": "Investigación de operaciones · 9.ª ed.",
    "author": "Hamdy A. Taha",
    "area": "Operaciones y calidad",
    "id": "136okEreJlAiTUkSxNwKesRSzLrnS_P1O"
  },
  {
    "title": "Publicidad, promoción y comunicación integral en marketing",
    "author": "Kenneth E. Clow y Donald Baack",
    "area": "Marketing",
    "id": "1HFi70qoH6Q2pZxMyIvkJo6WbAo5X-GgB"
  },
  {
    "title": "La responsabilidad social de la empresa en América Latina. Manual de gestión",
    "author": "Antonio Vives y Estrella Peinado-Vara (editores)",
    "area": "Estrategia",
    "id": "1iW8chL41jbRb82lWvU-DZLIQ8QnkOoAE"
  },
  {
    "title": "Administración · 6.ª ed.",
    "author": "James A. F. Stoner, R. Edward Freeman y Daniel R. Gilbert Jr.",
    "area": "Administración",
    "id": "1TfzV0mRuv9ZI7rVr2pBKY1TILWFWen21",
    "cover": "assets/portadas/stoner.jpg"
  },
  {
    "title": "Matemáticas aplicadas a la ingeniería y administración",
    "author": "Nilo Alfredo Poveda Cisneros, Heriberto Rolán Medina Franco y Bolívar Rosendo Duchi Ortega",
    "area": "Matemáticas y estadística",
    "id": "1no8D4aADzIH4CYm4bp_cZMYSreXtlxgT"
  },
  {
    "title": "Administración en los servicios de salud",
    "author": "Martha Narcisa Mazacón Gómez y otros",
    "area": "Administración",
    "id": "1tiDPaVJQZ3FDb8tkimx2Yw7oMmrDK8lo"
  },
  {
    "title": "Investigación de operaciones",
    "author": "Samuel Hidalgo",
    "area": "Operaciones y calidad",
    "id": "15-DrYJpk_hcMyrPwikhOlijxgcr_qGUm"
  },
  {
    "title": "Kleppner. Publicidad",
    "author": "J. Thomas Russell, W. Ronald Lane y Karen Whitehill King",
    "area": "Marketing",
    "id": "15DRlkZ_kF6DPqySzZJfcWSl8P-Vov1-o"
  },
  {
    "title": "Manual de trabajo en equipo",
    "author": "Robert S. Winter",
    "area": "Talento humano",
    "id": "1MO8UiHnXOR-yqt0rPBxvny0jUhHnF4q_"
  },
  {
    "title": "Matemáticas aplicadas",
    "author": "Corporación Universitaria del Caribe (CECAR)",
    "area": "Matemáticas y estadística",
    "id": "1AMbHu21S9YFrgwXSFwFXzjIU2A5cUJbe"
  },
  {
    "title": "Matemáticas aplicadas a la economía y los negocios",
    "author": "Anita Dora Medina Bailón y otros",
    "area": "Matemáticas y estadística",
    "id": "1DVoVR93QdGv1pMVbnYnCNpYnS2DsvNlK"
  },
  {
    "title": "Matemáticas aplicadas a la administración y a la economía · 5.ª ed.",
    "author": "Jagdish C. Arya y Robin W. Lardner",
    "area": "Matemáticas y estadística",
    "id": "1Q8cTa_invlgjB_8ZhUTf1wjkLhigVGUu",
    "copies": [
      "1d_YE-ovbMJSfl4dO5Mv_IADBLwIlqj6T"
    ]
  },
  {
    "title": "Ingeniería industrial. Métodos, estándares y diseño del trabajo",
    "author": "Benjamin W. Niebel y Andris Freivalds",
    "area": "Operaciones y calidad",
    "id": "1gpREpbD6uabTNe3G_fHt_e4XpsKh2bY0"
  },
  {
    "title": "Economía, teoría y política",
    "author": "Francisco Mochón",
    "area": "Economía",
    "id": "1ePtX0gQc6v43X2M6WRP8ucUu-H5x8Dxi"
  },
  {
    "title": "Administración agropecuaria",
    "author": "Universidad Nacional Agraria",
    "area": "Administración",
    "id": "1gdv3mR_z0YYn9HDqvQhghn1nMSj67JqN"
  },
  {
    "title": "Planeación estratégica y la creación de valor en las organizaciones",
    "author": "Jairo Cedeño Pinargote y otros",
    "area": "Estrategia",
    "id": "1bXbuAqSWMypx04WJOvHDeKm1eSX9SSXh"
  },
  {
    "title": "Ingeniería industrial. Métodos de trabajo, tiempos y su aplicación a la planificación y a la mejora continua",
    "author": "José Agustín Cruelles Ruiz",
    "area": "Operaciones y calidad",
    "id": "1Z5o3uIRgmzRxhVwgemtqmZgieKNhUhRJ"
  },
  {
    "title": "Administración. Teorías, autores, fases y reflexiones",
    "author": "Jorge Eliécer Prieto Herrera e Ingrid Therán Barrios",
    "area": "Administración",
    "id": "1e4hOcmJN2vVUUBqSRbkX0llAWAsHpd4_"
  },
  {
    "title": "Principios básicos de administración",
    "author": "Jesús Bernal Magaña",
    "area": "Administración",
    "id": "1GNAhyYSML1Tn5wHrB1pOcBbReC14AUqM"
  },
  {
    "title": "Principios de economía",
    "author": "Gabriela Ertola Navajas y Federico Sturzenegger",
    "area": "Economía",
    "id": "1qEiUg0TIRTTFGmwp0AcLfiKixJrlfpLr"
  },
  {
    "title": "Principios de administración pública",
    "author": "Omar Guerrero",
    "area": "Administración pública",
    "id": "17CuWYOrp6W78y5pquBqvxlSMh7ut6AF2"
  },
  {
    "title": "Matemáticas para administración y economía",
    "author": "Ernest F. Haeussler Jr. y Richard S. Paul",
    "area": "Matemáticas y estadística",
    "id": "1QO2wQsCvg3foQrunRLxvXExX3J9HQTDj",
    "copies": [
      "1Zgba_DmEh8UWWQLd_svWC55qQz6XRAdE"
    ]
  },
  {
    "title": "Negocios internacionales",
    "author": "Adolfo Rivera Castillo",
    "area": "Negocios internacionales",
    "id": "1yMoqw505hfFHX4QfAlGrbSHLwkhZzkrK"
  },
  {
    "title": "Formulación y evaluación de proyectos",
    "author": "Óscar E. Narváez Martínez",
    "area": "Estrategia",
    "id": "1AFivkT4EsRV48agDjVPP3qddpfz2Uckk"
  },
  {
    "title": "Economía. Principios e instrumentos",
    "author": "Arthur O’Sullivan y Steven M. Sheffrin",
    "area": "Economía",
    "id": "1u-JRJTGbRQ2ywEHbgiCoULOdDu4geGO2"
  },
  {
    "title": "Cuadernos de derecho administrativo I. La administración pública",
    "author": "Guillermo Alejandro Ochoa Rodríguez",
    "area": "Administración pública",
    "id": "10fyD07rkITwM-tkSeLRdx9-BTOpJ03UK"
  },
  {
    "title": "Comercio exterior. Materia y ejercicios",
    "author": "Ricardo Bustillo",
    "area": "Negocios internacionales",
    "id": "1LQgJCbNSmTY1OEML2IdZhznzQtS88ULV"
  },
  {
    "title": "Mejore su negocio. El recurso humano y la productividad",
    "author": "Organización Internacional del Trabajo",
    "area": "Talento humano",
    "id": "15X4JmJkRbbTTLCtjdsYq1Pzs388h4D4l",
    "other": "1SXuX7DNRMcK1mZvFr3Zn83lZINk1TMBQ"
  },
  {
    "title": "La quinta disciplina",
    "author": "Peter Senge",
    "area": "Administración",
    "id": "1S3bhqoOIqYu7-WeWmypilljZI1hNhbUc"
  },
  {
    "title": "Marketing 4.0",
    "author": "Philip Kotler, Hermawan Kartajaya e Iwan Setiawan",
    "area": "Marketing",
    "id": "1x6QCU4uAlmtECCZj0XA0vUMwK7A0Bi-A"
  },
  {
    "title": "Gestión del talento humano",
    "author": "Idalberto Chiavenato",
    "area": "Talento humano",
    "id": "1-YSGoirVdZbIvcyD_DVlbpujDZFzJn3R"
  },
  {
    "title": "Principios de administración financiera",
    "author": "Lawrence J. Gitman y Chad J. Zutter",
    "area": "Finanzas",
    "id": "11jO6OGs9Jf25nTnSiquZ5ifsFGCsI74f"
  },
  {
    "title": "Innovación empresarial",
    "author": "Rodrigo Varela",
    "area": "Estrategia",
    "id": "1POS4LUaQ6j1v8elKpBqnmrWHgB5pPoQt"
  },
  {
    "title": "Introducción a la teoría general de la administración",
    "author": "Idalberto Chiavenato",
    "area": "Administración",
    "id": "1zyN3xcqzWiEYGGIbCblZSzN1i4IlOyNJ",
    "copies": [
      "1jgoiykC9cn-GE8Sm-iQsq5uaNf6g-PHe"
    ]
  },
  {
    "title": "Control estadístico de la calidad y Seis Sigma",
    "author": "Humberto Gutiérrez Pulido y Román de la Vara Salazar",
    "area": "Operaciones y calidad",
    "id": "1W8FWX60K1ytusujwn-9_ixrJc0ArXSRd"
  },
  {
    "title": "Planeación estratégica",
    "author": "Idalberto Chiavenato",
    "area": "Estrategia",
    "id": "1KyhGEiSluZkmB0waGTW8jHPkjKn30fwn"
  },
  {
    "title": "Administración. Gestión organizacional, enfoques y proceso administrativo · 1.ª ed.",
    "author": "Lourdes Münch",
    "area": "Administración",
    "id": "1QU51KP5sQIxpHsZzKWebr3kzqgYmdNM5"
  },
  {
    "title": "Administración de ventas",
    "author": "Mark W. Johnston y Greg W. Marshall",
    "area": "Marketing",
    "id": "1lnYnXc2a_QQd7ymS_5Qqm_07EX7AgVLv"
  },
  {
    "title": "Administración. Gestión organizacional, enfoques y proceso administrativo · 2.ª ed.",
    "author": "Lourdes Münch",
    "area": "Administración",
    "id": "1l8dd_Tt-TmYreuKLbDf0raNKrtmvXy5U"
  },
  {
    "title": "Administración. Proceso administrativo",
    "author": "Idalberto Chiavenato",
    "area": "Administración",
    "id": "17kDpum1nEuKZhlCGSrGSxMVSkHJlLTU0"
  },
  {
    "title": "Administración de operaciones. Producción y cadena de suministros · 14.ª ed.",
    "author": "F. Robert Jacobs y Richard B. Chase",
    "area": "Operaciones y calidad",
    "id": "1CyQbfFE99Rem3oqjtQc136AtuxqPTh9n"
  },
  {
    "title": "Administración de ventas",
    "author": "David Jobber y Geoff Lancaster",
    "area": "Marketing",
    "id": "1NU1nhgofLwhBu_glF7NbHl-kGTmKMdvs"
  },
  {
    "title": "Análisis y diseño de experimentos",
    "author": "Humberto Gutiérrez Pulido y Román de la Vara Salazar",
    "area": "Investigación",
    "id": "17zmRUuWLEIlxe-SnyahDE58vZwZk3nSP"
  },
  {
    "title": "Administración de operaciones. Producción y cadena de suministros · 13.ª ed.",
    "author": "Richard B. Chase y F. Robert Jacobs",
    "area": "Operaciones y calidad",
    "id": "1ILH2mkwZwUXCa5XfgxsfrchXfrEzRXiQ"
  },
  {
    "title": "Comportamiento organizacional. La dinámica del éxito en las organizaciones",
    "author": "Idalberto Chiavenato",
    "area": "Talento humano",
    "id": "1ag0VQcA9ChQ-5w15kNMslamHh6EF9nqw"
  },
  {
    "title": "Comportamiento del consumidor",
    "author": "Leon G. Schiffman y Leslie Lazar Kanuk",
    "area": "Marketing",
    "id": "1CUvDwHiPUf8lmPSXRzTwJZx3PHrkM3X9"
  },
  {
    "title": "Conceptos de administración estratégica · 14.ª ed.",
    "author": "Fred R. David",
    "area": "Estrategia",
    "id": "1GwZ-d2bkKkgmwZhpt9K7kVGRYr-MIsEg"
  },
  {
    "title": "Calidad total. Herramienta para crear valor",
    "author": "Walter Navas, Vicente Catota y Santiago Ramírez",
    "area": "Operaciones y calidad",
    "id": "10rS4EGyQN8kR9NV98MTKBzK4c70oxQ0z"
  },
  {
    "title": "Dirección de la producción y de operaciones",
    "author": "Jay Heizer y Barry Render",
    "area": "Operaciones y calidad",
    "id": "1iCNobsPJKzHlJG5HimdXsrGpiT6jlYAU"
  },
  {
    "title": "El clima de trabajo en las organizaciones",
    "author": "Luc Brunet",
    "area": "Talento humano",
    "id": "1jVmwiDqlY4oz60wcEwiYowNfLpVYojjs"
  },
  {
    "title": "El diagrama de Ishikawa",
    "author": "50Minutos",
    "area": "Operaciones y calidad",
    "id": "1xwjD0XRp3IWP_z-3GyJZhGeO-eTtOYQ3"
  },
  {
    "title": "Enfoque y gestión pública territorial",
    "author": "ESAP",
    "area": "Administración",
    "id": "1QNroH3-hNYr370giaOw45OjLlJyxRu3F"
  },
  {
    "title": "Administración financiera internacional",
    "author": "Cheol S. Eun y Bruce G. Resnick",
    "area": "Finanzas",
    "id": "1qfATTfrgqizp9t0xnVJto1lfluHbKZ4b"
  },
  {
    "title": "Fundamentos de marketing",
    "author": "Philip Kotler y Gary Armstrong",
    "area": "Marketing",
    "id": "1mbWnDLQk8MTiAcboOBXNo_qExDR16t_Z"
  },
  {
    "title": "Fundamentos de administración financiera",
    "author": "Stanley B. Block, Geoffrey A. Hirt y Bartley R. Danielsen",
    "area": "Finanzas",
    "id": "176mQ__Gil3IaIJ7TvvmLq-RVdEaDrltj"
  },
  {
    "title": "Fundamentos de administración",
    "author": "Antonio Cesar Amaru",
    "area": "Administración",
    "id": "1IAdq_0aQYxW3Szkwv99DnYoc1heHwCYM"
  },
  {
    "title": "Fundamentos de administración financiera · 13.ª ed.",
    "author": "James C. Van Horne y John M. Wachowicz Jr.",
    "area": "Finanzas",
    "id": "1veAZEYUKzqM90FThJx_Ed77cU-w5mMkl"
  },
  {
    "title": "Fundamentos de administración. Casos y prácticas",
    "author": "Lourdes Münch Galindo",
    "area": "Administración",
    "id": "1vC9xrpqmBuICvtrb4HuphgIeYh2kKTfa"
  },
  {
    "title": "Gestión logística",
    "author": "Autor por confirmar",
    "area": "Operaciones y calidad",
    "id": "1Y1m0AAcpUrZY76PEpm2qQf-uSjdYdh_r"
  },
  {
    "title": "Guía del PMBOK · 6.ª ed.",
    "author": "Project Management Institute",
    "area": "Estrategia",
    "id": "13PtbVLjw4jDKaOiRetlOt83497l6pQhk"
  },
  {
    "title": "Inteligencia emocional",
    "author": "Daniel Goleman",
    "area": "Talento humano",
    "id": "1gSlJjOIwkJ0hWL7LWBpq92nfk47NRrv6"
  },
  {
    "title": "Administración y logística en la cadena de suministros",
    "author": "Donald J. Bowersox, David J. Closs y M. Bixby Cooper",
    "area": "Operaciones y calidad",
    "id": "1i8LGH6JSuRbP56flPQH0bjZG1_CFDLMQ"
  },
  {
    "title": "La gerencia efectiva",
    "author": "Peter F. Drucker",
    "area": "Administración",
    "id": "1JfX4TAZ93SFUW3mSi7qBewWg2AukBOkq"
  },
  {
    "title": "Principios de administración de operaciones",
    "author": "Jay Heizer y Barry Render",
    "area": "Operaciones y calidad",
    "id": "1HbSBrJ0eLdPuVbxR5argHH9yB_c1XPTA"
  },
  {
    "title": "Administración de operaciones. Producción y cadena de suministros",
    "author": "Richard B. Chase, F. Robert Jacobs y Nicholas J. Aquilano",
    "area": "Operaciones y calidad",
    "id": "1unG70LTBYMTEv1WMtltwYvTGCVcLF9Hp",
    "copies": [
      "1pTU50GotD3_eBLKX59KcN-QPyjSI1HNt"
    ]
  },
  {
    "title": "Calidad total y productividad · 3.ª ed.",
    "author": "Humberto Gutiérrez Pulido",
    "area": "Operaciones y calidad",
    "id": "1YzHckI_tZSpTmvhnyGYLk_BmfgxgvOjW",
    "other": "1dMU-RtgYSR6zsDa9hHjf3ShVN1O3r9-s"
  },
  {
    "title": "Dirección estratégica, logística y distribución internacional",
    "author": "Mario Dávila Iragundi",
    "area": "Operaciones y calidad",
    "id": "1T_ojeh5ZvPe_5TNU2So4LRo9tRMTcC4C"
  },
  {
    "title": "Conceptos de administración estratégica · 9.ª ed.",
    "author": "Fred R. David",
    "area": "Estrategia",
    "id": "1vkf_5Mo9aWU44DJz9BLzHWtqCxhFL3eS"
  },
  {
    "title": "Dirección de mercadotecnia",
    "author": "Philip Kotler",
    "area": "Marketing",
    "id": "1VYL2GRzKWS4xWfaU3ifqODHYxV6EDJNb"
  },
  {
    "title": "Marketing",
    "author": "Philip Kotler y Gary Armstrong",
    "area": "Marketing",
    "id": "1gzeUDslrLeTLZAA5j2b3tPgbQw4LYuQX"
  },
  {
    "title": "Metodología de la investigación · 3.ª ed.",
    "author": "César A. Bernal",
    "area": "Investigación",
    "id": "1vDn2IN1GwjhYlRf-MrT3EAnFo06jxBzB"
  },
  {
    "title": "Metodología de la investigación. Las rutas cuantitativa, cualitativa y mixta",
    "author": "Roberto Hernández Sampieri y Christian Mendoza Torres",
    "area": "Investigación",
    "id": "1plOVS3wj7lq3C-hMNRm6PO-on3li2K-d"
  },
  {
    "title": "Metodología de la investigación · 4.ª ed.",
    "author": "Roberto Hernández Sampieri, Carlos Fernández Collado y Pilar Baptista Lucio",
    "area": "Investigación",
    "id": "19NrQNItRF2ITRec_J1T9C1EGC-wetTSQ"
  },
  {
    "title": "Principios de la administración comercial",
    "author": "Carlos Ibáñez Brambila",
    "area": "Marketing",
    "id": "1uAN4lVwkomOvivTzECgv82EnyEU3SQ1b"
  },
  {
    "title": "Análisis sectorial y competitividad",
    "author": "Benjamín Betancourt",
    "area": "Estrategia",
    "id": "1uars4G9UkWEQejnVjgpSLJoXJXSI5-qj"
  },
  {
    "title": "Entorno organizacional. Análisis y diagnóstico",
    "author": "Benjamín Betancourt",
    "area": "Estrategia",
    "id": "1vMDWKJXLcI5vIR_qNG9bevWj2bNBX_PT"
  },
  {
    "title": "Planeación estratégica. Papeles de trabajo para planes estratégicos",
    "author": "Benjamín Betancourt",
    "area": "Estrategia",
    "id": "1-uthY0QojE9qvn5wZa3HRXl_LVO1eFtJ"
  },
  {
    "title": "Administración de negocios gastronómicos",
    "author": "Germán De Bonis",
    "area": "Administración",
    "id": "1r7dTMK_DIErHsfvMEcUaIePSugeYcHdq"
  },
  {
    "title": "El proceso estratégico",
    "author": "Henry Mintzberg y James Brian Quinn",
    "area": "Estrategia",
    "id": "1Wi9CLdBW1Seh5rQpXldRJF0gp7b6iuOJ"
  },
  {
    "title": "Comportamiento organizacional · 13.ª ed.",
    "author": "Stephen P. Robbins y Timothy A. Judge",
    "area": "Talento humano",
    "id": "1j03F2DUMXpiTIrDMck3OZpKuubCH7c9e"
  },
  {
    "title": "Comportamiento organizacional · capítulo 3",
    "author": "Stephen P. Robbins y Timothy A. Judge",
    "area": "Talento humano",
    "id": "1QDlWo4evTyNvDRBZ3W1NvnA-MoygUGPx"
  },
  {
    "title": "Metodología de la investigación · 6.ª ed.",
    "author": "Roberto Hernández Sampieri, Carlos Fernández Collado y Pilar Baptista Lucio",
    "area": "Investigación",
    "id": "1phhPjTSsknmpGnKJmE4VU_8-bhEKMA2t"
  },
  {
    "title": "Teoría organizacional. Diseño y cambio en las organizaciones",
    "author": "Gareth R. Jones",
    "area": "Administración",
    "id": "1OBf9MdLIvG9-GCtc8cusRj_Tobn-Pq2Y"
  },
  {
    "title": "Teoría y diseño organizacional",
    "author": "Richard L. Daft",
    "area": "Administración",
    "id": "13AzzgplHxYmHUBV_m1HHYsVWFisCpjIV"
  },
  {
    "title": "El arte de la guerra",
    "author": "Sun Tzu",
    "area": "Estrategia",
    "id": "18kx-hvwKJZdHg-UZs1jUdPcukc7AZTES"
  },
  {
    "title": "Diseño de organizaciones eficientes",
    "author": "Henry Mintzberg",
    "area": "Administración",
    "id": "1zq41Q9iZcVS8lnOUbLmlx21mJ75e9BKz"
  }
];
