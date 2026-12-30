# Proofly

Tu autoría, sellada con criptografía y verificable en segundos.

Proofly es el proyecto de startup que hemos hecho para la asignatura de Fundamentos de Ingeniería Informática en la Universidad Francisco de Vitoria (Grupo B2-4). La idea sale de nuestra Práctica 1 sobre blockchain: queríamos convertir lo que investigamos en una herramienta sencilla y útil para el día a día.

- **Web pública (GitHub Pages):**  https://marioricobermejo.github.io/Proofly/
- **Repositorio:** https://github.com/MarioRicoBermejo/Proofly

## De qué va la web

Proofly es una plataforma web que permite a los usuarios registrar sus creaciones digitales mediante tecnología blockchain de forma sencilla, rápida y segura. Su objetivo es facilitar que cualquier persona pueda demostrar que disponía de un archivo en una fecha y hora determinadas, sin necesidad de compartir su contenido. Para ello, se genera una huella digital única del archivo que queda registrada en blockchain. De esta manera, ofrecemos a estudiantes, diseñadores, programadores, músicos y empresas una herramienta accesible para proteger sus creaciones frente al plagio y las posibles disputas de autoría.

## Mapa de navegación (Sitemap)

```mermaid
flowchart TD
    Home["index.html (Landing Page)"]
    Home --> Prod["public/producto.html (Producto / Solución)"]
    Home --> Startup["public/sobre-nosotros.html (Sobre Proofly)"]
    Home --> Equipo["public/equipo.html (Equipo / Organigrama)"]
    Home --> Blog["public/blog.html (Noticias / Blog)"]
    Home --> Socios["public/socios.html (Socios y Ecosistema)"]
    Home --> Contacto["public/contacto.html (Contacto / Demo)"]
    Home --> Legal["public/legal-faq.html (Legal y FAQ)"]

    Equipo --> P1["public/perfil-p1.html (CEO + CFO)"]
    Equipo --> P2["public/perfil-p2.html (CTO + COO)"]
    Equipo --> P3["public/perfil-p3.html (CPO + UX/UI)"]
    Equipo --> P4["public/perfil-p4.html (CMO)"]
```

## Diseño del producto

**Proofly** nace a partir del análisis realizado en la Práctica 1 sobre tecnología blockchain, funciones hash y marcas de tiempo (timestamps). Mientras que la mayoría de aplicaciones de blockchain suelen percibirse como complejas o vinculadas únicamente a criptomonedas, Proofly aplica estos mismos fundamentos técnicos a un problema cotidiano y fácil de entender: **demostrar la autoría y la anterioridad de un archivo digital**.

- **Problema que resuelve:** El plagio en entornos digitales y la lentitud o el coste económico de registrar obras, borradores o documentos confidenciales mediante vías tradicionales.
- **Necesidades de los usuarios:** Creadores (diseñadores, fotógrafos, músicos, programadores) y pequeñas empresas necesitan un método rápido, económico y privado para acreditar que poseían una obra en una fecha y hora concretas.
- **Propuesta de valor:** El usuario no sube el archivo completo a ningún servidor; se calcula su huella criptográfica (hash SHA-256) y únicamente esa cadena alfanumérica se registra con marca de tiempo en blockchain. De este modo se garantiza la confidencialidad y la verificabilidad.
- **Modelo de negocio:** Modelo **Freemium** con un plan **Gratis** de entrada (limitado en registros mensuales), un plan **Pro** de suscripción mensual para creadores activos, un plan **Estudio** orientado a pequeños equipos y agencias, un plan **Empresa** a medida y un **Pack Puntual** de pago único.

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

- **Nicolás Prudencio Salvador (CEO y CFO):** se encarga de la idea general, la página de *Sobre nosotros*, el modelo de negocio y los planes, el resumen de costes y riesgos, y la búsqueda de socios. *Por qué estos roles:* me interesaba llevar la parte de organización del grupo, redactar la documentación y plantear el modelo de negocio y los costes para que la idea tuviera sentido.
- **Aitor Solís Martínez (CTO y COO):** lleva el repositorio, Git/GitHub, la publicación en GitHub Pages, el formulario de contacto y los textos legales/FAQ. *Por qué estos roles:* La parte técnica me interesa especialmente y estos roles me permiten trabajar tanto en el desarrollo de la web como en la organización e integración de las aportaciones del equipo.
- **Mario Rico Bermejo (CPO y UX/UI Lead):** Mario Rico Bermejo (CPO y UX/UI Lead): define cómo es el producto y desarrolla la página de Producto, elabora el mapa de navegación (sitemap), diseña la identidad visual y crea el CSS común para toda la web, además de redactar el apartado de Diseño del producto en la documentación.
- **Zhuo Zhuo Weng (CMO):** hace la página principal (`index.html`), el enfoque comercial, el organigrama, el blog y las imágenes. *Por qué estos roles:* He elegido este rol porque la verdad es que me llama bastante la atención la parte creativa y comunicativa del proyecto. Creo que por muy buena que sea una idea, si no sabemos cómo transmitirla, de poco sirve. Por ello, me gustaría que cualquier persona que entre en nuestra web pueda entender de forma sencilla qué ofrecemos y en qué le puede ayudar nuestra plataforma.

## Tecnologías usadas

- **HTML5:** para estructurar las páginas, los contenidos, el menú y el formulario de contacto mediante etiquetas semánticas.
- **CSS3:** para aplicar la identidad visual común definida en `css/styles.css`, reutilizando los componentes y adaptando las páginas a diferentes tamaños de pantalla.
- **JavaScript:** para comprobar los campos del formulario en el navegador, mostrar los errores y dar feedback cuando se validan correctamente.
- **Git y GitHub:** para controlar las versiones, trabajar en un repositorio compartido y registrar las aportaciones mediante commits diferenciados.
- **GitHub Pages:** es el alojamiento estático elegido para publicar el proyecto sin mantener un servidor propio. La activación depende de los permisos del propietario.
- **Herramientas de IA:** se han utilizado asistentes de IA (como ChatGPT y Gemini) y GitHub Copilot (en VS Code y en sugerencias de mensajes de commit) como apoyo para redactar, generar y revisar código y documentación. El código y los textos generados se revisan y adaptan por los integrantes antes de la entrega.

El prototipo utiliza tecnologías web estáticas. El sellado blockchain con SHA-256, marcas de tiempo y certificados es la propuesta técnica de Proofly; no hay un servicio de producción conectado en esta versión.

## Socios y ecosistema

Para que Proofly sea realista, hemos elegido cuatro empresas o proyectos reales relacionados con blockchain que ya vimos en la Práctica 1. No hay acuerdos reales con ellos (es un trabajo de clase), pero encajan con la tecnología que usaría la web:

- **[Ethereum Foundation (Ethereum)](https://ethereum.org/es/energy-consumption/):** la usamos como referencia porque al pasar a *Proof of Stake* (PoS) bajó su gasto energético en más de un 99 %. Así evitamos depender de redes que consumen mucha electricidad.
- **[IBM](https://www.ibm.com/es-es/think/topics/benefits-of-blockchain):** es un referente en blockchain para empresas (con herramientas como Hyperledger Fabric). Nos sirve para plantear cómo funcionaría nuestro plan *Empresa*, pensado para compañías con más control de permisos.
- **[Chainlink](https://chain.link/):** conecta contratos inteligentes con datos reales de fuera de la cadena de forma verificable. Más adelante serviría si queremos ligar los sellos de tiempo a comprobaciones externas.
- **[Polygon](https://polygon.technology/):** es una red de Capa 2 rápida y con comisiones muy bajas. Permite agrupar muchas huellas SHA-256 en un árbol de Merkle y registrarlas gastando poco, que es lo que hace viable tener un plan gratis.

## Cómo hemos trabajado

Primero repartimos las páginas por roles y se definieron el mapa de navegación y los estilos comunes. Cada integrante ha ido añadiendo sus secciones al mismo repositorio mediante commits separados para que todo quede integrado y sea fácil revisar los cambios: por ejemplo, la estructura inicial del `README.md`, las páginas *Sobre nosotros* y *Socios* y el perfil de CEO/CFO; el diseño CSS común, el sitemap y la página de producto; y, en la parte de CTO y COO, el JavaScript, el formulario, el apartado legal y FAQ, el perfil personal y la configuración de Git.

La estructura del proyecto se organiza en:

- `index.html`: página de inicio, a cargo de la persona responsable de marketing.
- `public/`: páginas de contenido y perfiles personales.
- `css/`: hoja de estilos global para mantener el mismo diseño.
- `js/`: código de comportamiento, incluida la validación del formulario.
- `images/`: fotografías y recursos gráficos.
- `README.md`, `.gitignore` y `LICENSE`: documentación, exclusiones de archivos locales y licencia del código.

Antes de cerrar la entrega quedará comprobar los enlaces de navegación, cargar las imágenes y validar el formulario en la web desplegada. Cuando todos los integrantes hayan terminado, se generará `changes.log` con `git log > changes.log` y se preparará el ZIP final.

## Problemas que nos encontramos

- **Carpetas y archivos de configuración:** al integrar la parte técnica faltaban la carpeta `js/` y el archivo `.gitignore`. Se han añadido sin modificar la licencia ni los archivos de los compañeros.
- **Coherencia de estilos y rutas:** para evitar tener diseños diferentes, se ha reutilizado `css/styles.css`. Como las páginas están dentro de `public/`, se enlazan los estilos y el script mediante rutas relativas con `../`.
- **Limitación del formulario:** GitHub Pages aloja contenido estático y no recibe mensajes por sí solo. Por ello, la validación se realiza en el navegador y se informa de que el envío es una demostración, sin almacenar los datos.
- **Permisos del repositorio:** la cuenta del CTO puede hacer commits, pero no acceder a las opciones de configuración. Queda pendiente que el propietario active GitHub Pages y compruebe el acceso del profesor.
- **Integración final:** todavía es necesario incorporar la página de inicio, el equipo y las noticias, y unificar el enlace a *Sobre Proofly* en los archivos HTML que aún apuntan a `startup.html` para que coincidan con el archivo real (`sobre-nosotros.html`). La fotografía real del CTO ya está incorporada en `images/foto-p2.svg` (que contiene la fotografía JPEG recortada y optimizada, tras un error en la subida directa del JPG), mientras que otras fotografías reales (como la del CEO/CFO) siguen pendientes de subir.

## Conclusiones

Con Proofly hemos podido bajar a tierra lo que investigamos en la Práctica 1 sobre blockchain (funciones hash SHA-256, árboles de Merkle y *Proof of Stake*) y convertirlo en una propuesta de startup realista y fácil de explicar para alguien ajeno al tema.

En la parte práctica nos llevamos sobre todo la experiencia de trabajar cuatro personas sobre el mismo repositorio con Git y GitHub: hacer *Pull* antes de editar, separar los commits por tarea y mantener coherencia entre rutas, nombres de archivos y la hoja de estilos compartida `css/styles.css`. Al principio hubo algunos desajustes (como el nombre de `sobre-nosotros.html` frente a `startup.html`, los permisos del repositorio o pequeños estilos sueltos en los perfiles), pero coordinarnos nos ayudó a detectarlos a tiempo.

Si continuáramos el proyecto más allá de la asignatura, el siguiente paso sería pasar del prototipo estático a una aplicación real conectada a una red de Capa 2 para calcular y registrar los hashes de forma automática, además de añadir un servidor propio para gestionar cuentas y el formulario de contacto.
