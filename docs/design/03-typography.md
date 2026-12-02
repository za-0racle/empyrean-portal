# Typography

Editorial headings use Playfair Display when locally available, otherwise Georgia. Interface and body use Inter when locally available, otherwise system fonts. No external font service or unverified font file is required. Hero heading scales with clamp; portal headings use the interface font. Actual font rendering is unverified.
## Visual refinement

The heading stack now prefers Plus Jakarta Sans, with Inter and system sans-serif fallbacks. Body uses Inter and system sans-serif. The old Playfair/Georgia editorial direction was removed. No licensed font files are installed; actual loaded font depends on local availability and has not been browser-verified. Hero size uses a responsive 2.25?3.75rem range. Obtain licensed local assets and confirm loading before final typography acceptance.

## Local font integration

Inter (100?900) and Plus Jakarta Sans (200?800) normal variable Latin and Latin-extended WOFF2 subsets are locally hosted under public/fonts with their respective SIL Open Font License 1.1 files. CSS preserves Google Fonts unicode ranges and uses font-display: swap; system fallbacks remain for unsupported scripts and network failures. No runtime third-party font request or preload is used. Browser FontFaceSet verification remains outstanding.
