# Règles techniques

- Image d'aperçu social : `public/og-crawlers-1600.png` (1600×840), déclarée dans `__root.tsx` (og:image + width/height) et `DEFAULT_OG_IMAGE` de `src/lib/seo/pageHead.ts` — LinkedIn rejette les images de moins de 1600 px de large et se rabat sur une autre image de la page ; renommer le fichier à chaque changement pour contourner le cache des réseaux.

- Les paquets `npm:` importés par les fonctions Supabase (ex. stripe@14.21.0) doivent figurer en devDependencies à la même version — la vérification Deno résout les `npm:` depuis le node_modules racine.
- Resolve the existing auth-email-hook dependencies through Deno's cache (`nodeModulesDir: none`); its React 18 email templates must remain isolated from the application's React 19 runtime.
- Do not hand-edit the generated OAuth MCP function; its erased TypeScript annotations must be corrected in the generating SDK rather than patched in regenerated output.
