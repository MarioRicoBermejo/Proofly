# Proofly

Tu autoría, sellada con criptografía y verificable en segundos.

Proofly es el proyecto de startup que hemos hecho para la asignatura de Fundamentos de Ingeniería Informática en la Universidad Francisco de Vitoria (Grupo B2-4). La idea sale de nuestra Práctica 1 sobre blockchain: queríamos convertir lo que investigamos en una herramienta sencilla y útil para el día a día.

- **Web pública (GitHub Pages):** [Pendiente de poner el enlace]
- **Repositorio:** [Pendiente de poner el enlace]

## De qué va la web

[Proofly es una plataforma web que permite a los usuarios registrar sus creaciones digitales mediante tecnología blockchain de forma sencilla, rápida y segura. Su objetivo es facilitar que cualquier persona pueda demostrar que disponía de un archivo en una fecha y hora determinadas, sin necesidad de compartir su contenido. Para ello, se genera una huella digital única del archivo que queda registrada en blockchain. De esta manera, ofrecemos a estudiantes, diseñadores, programadores, músicos y empresas una herramienta accesible para proteger sus creaciones frente al plagio y las posibles disputas de autoría.]

## Mapa de navegación (Sitemap)

# Sitemap
```mermaid
flowchart TD
    Home["index.html (Landing Page)"]
    Home --> Prod["public/producto.html (Producto / Solución)"]
    Home --> Startup["public/startup.html (Sobre Proofly)"]
    Home --> Equipo["public/equipo.html (Equipo / Organigrama)"]
    Home --> Blog["public/blog.html (Noticias / Blog)"]
    Home --> Socios["public/socios.html (Socios y Ecosistema)"]
    Home --> Contacto["public/contacto.html (Contacto / Demo)"]
    Home --> Legal["public/legal-faq.html (Legal y FAQ)"]

    Equipo --> P1["public/perfil-p1.html (CEO + CFO)"]
    Equipo --> P2["public/perfil-p2.html (CTO + COO)"]
    Equipo --> P3["public/perfil-p3.html (CPO + UX/UI - Tú)"]
    Equipo --> P4["public/perfil-p4.html (CMO)"]
```
## Diseño del producto

**Proofly** nace a partir del análisis realizado en la Práctica 1 sobre tecnología blockchain, funciones hash y marcas de tiempo (timestamps). Mientras que la mayoría de aplicaciones de blockchain suelen percibirse como complejas o vinculadas únicamente a criptomonedas, Proofly aplica estos mismos fundamentos técnicos a un problema cotidiano y fácil de entender: **demostrar la autoría y la anterioridad de un archivo digital**.

- **Problema que resuelve:** El plagio en entornos digitales y la lentitud o el coste económico de registrar obras, borradores o documentos confidenciales mediante vías tradicionales.
- **Necesidades de los usuarios:** Creadores (diseñadores, fotógrafos, músicos, programadores) y pequeñas empresas necesitan un método rápido, económico y privado para acreditar que poseían una obra en una fecha y hora concretas.
- **Propuesta de valor:** El usuario no sube el archivo completo a ningún servidor; se calcula su huella criptográfica (hash SHA-256) y únicamente esa cadena alfanumérica se registra con marca de tiempo en blockchain. De este modo se garantiza la confidencialidad y la verificabilidad.
- **Modelo de negocio:** Modelo **Freemium** con un plan gratuito de entrada (limitado en registros mensuales), un plan Profesional de suscripción mensual para creadores activos y un plan Equipos orientado a agencias y estudios.

### Modelo de negocio y planes

Hemos planteado un modelo **Freemium** para que cualquiera pueda probar Proofly gratis y pagar solo si necesita más uso. Como es una startup ficticia, los precios son orientativos y pensados para el planteamiento de la práctica:

- **Gratis (0 €):** para probar la web o sellar algún archivo suelto, con un límite mensual básico.
- **Pro (unos 9 €/mes):** pensado para freelancers, diseñadores, músicos o programadores que necesiten sellar más archivos al mes y descargar certificados.
- **Estudio (unos 25 €/mes):** para equipos pequeños o estudios creativos que quieran varios usuarios y gestionar los sellos juntos.
- **Empresa (a medida):** para pymes y compañías con más volumen que necesiten soporte y opciones avanzadas de privacidad.
- **Pack Puntual (pago único, unos 15 €):** para quien no quiera suscribirse y solo necesite sellar un lote concreto de archivos.

**Costes, mercado y riesgos:**
- **Público:** creadores de contenido, freelancers, estudiantes y pequeñas empresas que necesitan demostrar que un archivo existía en una fecha concreta sin pasar por trámites caros.
- **Costes principales:** dominio, alojamiento de la web y las comisiones de registrar las huellas en red (se mantienen bajas al agrupar varias en árboles de Merkle y usar Capa 2).
- **Riesgos:** que mucha gente no entienda todavía qué es blockchain o desconfíe, la competencia con servicios de sellado que ya existen y tener que cumplir bien la normativa de datos (RGPD).

## Reparto de roles

Somos cuatro en el grupo y nos hemos repartido los siete roles de una startup para equilibrar el trabajo:

- **Nicolás Prudencio Salvador (CEO y CFO):** se encarga de la idea general, la página de *Sobre nosotros*, el modelo de negocio y los planes, el resumen de costes y riesgos, y la búsqueda de socios. *Por qué estos roles:* [añade en una línea el motivo real, por ejemplo: "se me da bien organizar el trabajo, plantear la parte de negocio y redactar la documentación"].
- **Aitor Solís Martínez (CTO y COO):** lleva el repositorio, Git/GitHub, la publicación en GitHub Pages, el formulario de contacto y los textos legales/FAQ. *Por qué estos roles:* [Pendiente - Aitor].
- **Mario Rico Bermejo (CPO y UX/UI Lead):** define cómo es el producto, el mapa de navegación, el diseño visual y el CSS común para toda la web. *Por qué estos roles:* [Pendiente - Mario].
- **Zhuo Zhuo Weng (CMO):** hace la página principal (`index.html`), el enfoque comercial, el organigrama, el blog y las imágenes. *Por qué estos roles:* [Pendiente - Zhuo Zhuo].

## Tecnologías usadas

[Pendiente - Aitor: explicar brevemente para qué hemos usado HTML, CSS, JavaScript, Git/GitHub, GitHub Pages y Copilot.]

## Socios y ecosistema

Para que Proofly sea realista, hemos elegido cuatro empresas o proyectos reales relacionados con blockchain que ya vimos en la Práctica 1. No hay acuerdos reales con ellos (es un trabajo de clase), pero encajan con la tecnología que usaría la web:

- **[Ethereum Foundation (Ethereum)](https://ethereum.org/es/energy-consumption/):** la usamos como referencia porque al pasar a *Proof of Stake* (PoS) bajó su gasto energético en más de un 99 %. Así evitamos depender de redes que consumen mucha electricidad.
- **[IBM](https://www.ibm.com/es-es/think/topics/benefits-of-blockchain):** es un referente en blockchain para empresas (con herramientas como Hyperledger Fabric). Nos sirve para plantear cómo funcionaría nuestro plan *Empresa*, pensado para compañías con más control de permisos.
- **[Chainlink](https://chain.link/):** conecta contratos inteligentes con datos reales de fuera de la cadena de forma verificable. Más adelante serviría si queremos ligar los sellos de tiempo a comprobaciones externas.
- **[Polygon](https://polygon.technology/):** es una red de Capa 2 rápida y con comisiones muy bajas. Permite agrupar muchas huellas SHA-256 en un árbol de Merkle y registrarlas gastando poco, que es lo que hace viable tener un plan gratis.

## Cómo hemos trabajado

[Pendiente - Aitor: contar cómo nos organizamos, las carpetas del proyecto y cómo fuimos subiendo cada parte.]

## Problemas que nos encontramos

[Pendiente - Aitor: apuntar los fallos técnicos o de Git/GitHub Pages que fueron saliendo y cómo los arreglamos.]

## Conclusiones

[Pendiente - Nicolás: rellenar al final cuando esté toda la web terminada.]
