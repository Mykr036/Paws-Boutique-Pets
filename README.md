# PAWS Boutique Pet — Sitio Web

E-commerce de una página para **PAWS Boutique Pet**, construido en Next.js 14
(App Router) + TypeScript + Tailwind CSS + Framer Motion + GSAP. Listo para
desplegar en Vercel.

---

## 1. Decisión de diseño importante: paleta de marca

Se te pidió revisar que la línea gráfica coincidiera con el manual de marca
(`manual_PA_WS.pdf`) que adjuntaste. Al hacerlo encontré que la paleta de ese
brief técnico (`#E9E0D8 / #111111 / #6B6B6B / #D8C6B4`) **no es la paleta
oficial** de tu manual. Tu manual define estos 7 colores:

| Token Tailwind | Hex | Uso |
|---|---|---|
| `cream` | `#F6EEE2` | Fondo base ("Algodón") |
| `sand` | `#C5B09E` | Bordes, superficies secundarias |
| `ink` | `#593527` | Texto principal y títulos |
| `cocoa` | `#604238` | Botones, color interactivo primario |
| `taupe` | `#92766D` | Texto secundario, color del logo |
| `rose` | `#CA908C` | Acento (uso puntual) |
| `sage` | `#959983` | Acento secundario |

**Usé la paleta de tu manual**, no la del brief de la página, para que el
sitio sea 100% coherente con tu identidad ya registrada (isotipo, logo,
papelería). El resultado conserva exactamente el mismo espíritu elegante,
cálido y premium que pedías (Apple / Alo / Moncler), solo que con tus colores
reales en vez de unos genéricos. Tipografías (Playfair Display + Inter),
layout, animaciones y estructura siguen tu brief al pie de la letra.

Si de verdad quieres migrar a la paleta gris/beige del segundo documento,
solo edita `tailwind.config.ts` — todo el sitio usa esos tokens, así que el
cambio se propaga automáticamente a cada componente.

## 2. Logos: encontré y corregí un problema

Los archivos `LOGO_*.png` que me compartiste **no tenían fondo transparente
real** (estaban aplanados sobre blanco, alpha=255 en toda la imagen), y
`LOGO_BLANCO.png` estaba completamente en blanco (el isotipo blanco se perdió
al exportar). Esto rompería el logo sobre el navbar transparente, el footer
oscuro y cualquier fondo que no sea blanco puro.

Generé versiones con transparencia real en `public/logo/`:

- `isotipo_t.png` — marca corazón/huellas, transparente, color crema
- `isotipo_ink_t.png` — misma marca, en color ink, para favicon
- `LOGO_CAFE_t.png`, `LOGO_BEIGEI_t.png`, `LOGO_NEGRO_t.png` — logotipo
  completo, transparentes

Te recomiendo pedir a quien diseñó el manual los **archivos fuente
(.ai/.fig/.svg)** y reexportar PNGs con canal alfa real — los que generé son
una solución robusta para producción, pero un re-export desde el original
siempre será más nítido.

## 3. Fotografía: placeholders intencionales

No tenía fotografía real de producto (perros con la camiseta, detalle de
tela, empaque, etc.), así que en vez de usar imágenes genéricas de internet
(con problemas de derechos de autor para un sitio comercial) o un gris roto,
cada espacio de foto muestra un **placeholder de marca**: degradado en tus
colores + textura sutil + marca de agua del isotipo + una etiqueta con la
descripción exacta de qué foto va ahí.

Esto te permite revisar el layout, los recortes y el ritmo visual del sitio
*ya mismo*, y reemplazar cada placeholder por tu fotografía oficial sin
tocar código: basta con pasarle la ruta de la imagen al componente
`PhotoFrame` (ver sección 6).

## 4. Stack técnico

- **Next.js 14** (App Router, Server Components donde aplica)
- **TypeScript** estricto
- **Tailwind CSS** con tokens de marca centralizados
- **Framer Motion** — fade-up por sección, hovers, slider de testimonios, FAQ
- **GSAP + ScrollTrigger** — parallax sutil de la foto del Hero
- **Lucide Icons**
- Metadata, JSON-LD (`Product` + `PetStore`), `sitemap.xml`, `robots.txt`,
  Open Graph e imagen OG generada en `public/og/paws-og.jpg`

Build verificado localmente: `tsc --noEmit` y `next lint` sin errores,
`next build` genera las 4 rutas como contenido estático
(`First Load JS` ≈ 190 kB en la home, dentro de presupuesto para Lighthouse
> 95).

## 5. Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
```

Para producción:

```bash
npm run build
npm run start
```

### Desplegar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), "Add New Project" → importa el repo.
3. Vercel detecta Next.js automáticamente — no se necesita configuración
   adicional ni variables de entorno.
4. Conecta tu dominio (`pawsboutiquepet.com`) desde Project Settings →
   Domains.

## 6. Cómo reemplazar contenido (sin tocar la lógica)

### Fotografía
Abre cualquier componente (`Hero.tsx`, `Story.tsx`, `Products.tsx`,
`Gallery.tsx`, `CTA.tsx`) y busca el componente `<PhotoFrame ... />`.
Agrégale la prop `src`:

```tsx
<PhotoFrame
  src="/images/hero-perro-colombia.jpg"   // pon el archivo en /public/images
  alt="Perro con camiseta de la Selección Colombia"
  className="absolute inset-0 h-full w-full"
/>
```

En cuanto `src` tiene valor, el placeholder desaparece y se muestra tu foto
real, optimizada automáticamente por `next/image` (lazy loading, formatos
AVIF/WebP, tamaños responsivos).

**Medidas recomendadas para cada foto:**

| Sección | Relación de aspecto sugerida | Mínimo recomendado |
|---|---|---|
| Hero | 16:10 horizontal | 2400×1500 px |
| Historia (taller) | 4:5 vertical | 1600×2000 px |
| Producto (tarjeta) | 4:5 vertical | 1600×2000 px |
| Galería (6 fotos) | mixto (cuadrado y 3:4) | 1200×1200 – 1200×1600 px |
| CTA final | 16:9 horizontal | 2400×1350 px |

### Precios, tallas, WhatsApp, Instagram, ubicación
Todo vive en **`lib/constants.ts`**. Es el único archivo que necesitas tocar
para:
- Cambiar precios o tallas (`ALL_SIZES`, `SIZE_GROUPS`)
- Cambiar los números de WhatsApp o el mensaje predeterminado (`CONTACT`)
- Cambiar el Instagram o la ubicación/cobertura de envíos
- Editar beneficios, testimonios y preguntas frecuentes (`BENEFITS`,
  `TESTIMONIALS`, `FAQS`)

### Colores y tipografía
`tailwind.config.ts` (colores) y `app/layout.tsx` (familias y pesos de
Playfair Display / Inter vía `next/font/google`).

## 7. Estructura del proyecto

```
app/
  layout.tsx        Metadata, fonts, JSON-LD
  page.tsx          Composición de todas las secciones
  globals.css       Estilos base, scrollbar, foco, grano de fondo
  robots.ts / sitemap.ts
components/
  Navbar.tsx        Navbar transparente → glass al hacer scroll
  Hero.tsx          Sección 1 — full-bleed, parallax GSAP
  ScrollIndicator.tsx
  Story.tsx         Sección 2 — Nuestra historia
  Products.tsx      Sección 3 — Producto + selector de talla
  PriceTable.tsx     Tabla de precios (tarjeta premium)
  Gallery.tsx       Galería tipo masonry
  Benefits.tsx      Beneficios (iconos)
  Testimonials.tsx  Slider de testimonios
  FAQ.tsx           Acordeón
  CTA.tsx           Llamado a la acción final
  Footer.tsx
  WhatsAppFloating.tsx
  ui/
    Button.tsx, Reveal.tsx, SectionHeading.tsx, PhotoFrame.tsx, SealBadge.tsx
lib/
  constants.ts      Toda la data de negocio (precios, contacto, copy)
  utils.ts, gsap.ts
public/
  logo/             Logos originales + versiones transparentes corregidas
  og/               Imagen Open Graph generada
```

## 8. El elemento de marca distintivo

El "sello" giratorio (`SealBadge.tsx`) — el isotipo de PAWS rodeado por un
texto orbitando ("HECHO CON AMOR · EDICIÓN TRICOLOR") — es la firma visual
del sitio: aparece en el Hero y en el CTA final, como el sello de un atelier
que certifica que cada pieza está hecha con cuidado, no producida en masa.
Es el único elemento "llamativo" del diseño — el resto del sitio es
deliberadamente silencioso para que ese sello, la tipografía y la fotografía
sean lo que se recuerde.

## 9. Pendientes recomendados antes de publicar

- [ ] Reemplazar los 11 placeholders de foto por fotografía real (ver tabla
      de medidas arriba).
- [ ] Pedir el archivo fuente del logo al diseñador para máxima nitidez.
- [ ] Confirmar/registrar el dominio `pawsboutiquepet.com` (o el que decidas)
      y actualizarlo en `lib/constants.ts` → `BRAND.domain`.
- [ ] Revisar los 5 testimonios de ejemplo — son ficticios y deben
      reemplazarse por testimonios reales de clientes (o quitarse hasta
      tenerlos).
- [ ] Verificar los dos números de WhatsApp — actualmente ambos apuntan al
      principal (`322 570 3048`); si quieres alternar o usar el segundo
      número (`314 535 3392`) en algún punto, dímelo y lo conecto.
