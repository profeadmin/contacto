const books = [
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
    "id": "1zyN3xcqzWiEYGGIbCblZSzN1i4IlOyNJ"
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
    "id": "1unG70LTBYMTEv1WMtltwYvTGCVcLF9Hp"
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
