# legal: GitHub Pages website

`website/` is the directly published, native HTML/CSS/JavaScript site for GitHub Pages. It does not require a dependency installation, compilation, build output directory, or deployment workflow. The production hostname remains `https://legal.grstudios.shop`.

The authorized original legal page content and required frontend assets were preserved when creating the static routes. The App Store, Media Store, watch-face pages, and private business-signature page are not published. This does not grant rights to private backend source, third-party assets, or GR Studios branding.

Private backend implementation and internal infrastructure documentation remain outside this public website. Never publish the parent Websites directory or backend source.

The public Firebase client connection continues to read the existing Firestore branding document. Firebase client configuration is public browser configuration, not a server credential. GitHub Pages cannot host the former Firebase-backed admin dashboards, uploads, or server-side functionality. The static contact page directs visitors to the published email address; it does not submit to a backend.

No custom domain, DNS, Cloudflare, Firebase, R2, or hosting configuration was changed.
