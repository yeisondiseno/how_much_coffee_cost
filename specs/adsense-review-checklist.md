# Checklist para solicitar revisión en AdSense

Usar **después de desplegar** los cambios de remediación (FAQ, meta AdSense, script siempre visible).

## 0. Bloqueante: email de contacto

- [ ] Crear registros MX para `howmanycoffees.net` (el 24 dic 2026 no había ninguno, así que `contact@howmanycoffees.net` no recibe correo) y enviarse un mensaje de prueba

## 1. Search Console

- [ ] Reenviar `https://www.howmanycoffees.net/sitemap.xml`
- [ ] Inspeccionar y solicitar indexación de:
  - `https://www.howmanycoffees.net/en/faq`
  - `https://www.howmanycoffees.net/en/about`
  - `https://www.howmanycoffees.net/en/contact`
  - `https://www.howmanycoffees.net/en/privacy`
- [ ] Confirmar que `/en/blog` redirige a `/en/faq` (301)
- [ ] Confirmar que `/fr/faq` (y demás idiomas sin traducir) tiene canonical a `/en/faq` y no está en el sitemap
- [ ] Verificar con `site:howmanycoffees.net faq` que Google indexa la nueva página

## 2. Verificación técnica en producción

- [ ] El HTML incluye `<meta name="google-adsense-account" content="ca-pub-8195825937047934">`
- [ ] El script `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js` carga sin aceptar cookies
- [ ] `ads.txt` accesible en `https://www.howmanycoffees.net/ads.txt`
- [ ] Footer enlaza a FAQ, Privacy, Terms, About, Contact

## 3. Esperar antes de solicitar revisión

- [ ] Han pasado **mínimo 2 semanas** desde el despliegue
- [ ] Las URLs nuevas aparecen como indexadas en Search Console

## 4. AdSense

- [ ] Ir a **Sitios** → `howmanycoffees.net` → **Solicitar revisión**
- [ ] Mensaje sugerido: _"We added a coffee habit cost calculator, custom price per cup, and exchange rates refreshed daily with their date and source. We corrected inaccurate content, fixed translations, and consolidated untranslated FAQ pages."_

## 5. Después de la aprobación

- [ ] Activar `NEXT_PUBLIC_SHOW_ADS=true` en producción
- [ ] Verificar que las unidades de anuncio se renderizan correctamente
