# Performance baseline

No Lighthouse, FCP, LCP, TBT, CLS, Speed Index, INP, network waterfall or bundle measurements available. No real-user field data was accessed. Production URL was inaccessible to the web tool; local build failed with process spawn EPERM. Existing dist is not a validated current build. Do not treat requested Lighthouse 95+/SEO 100, LCP ?2.5 s, INP ?200 ms and CLS ?0.1 as measured results or guarantees.

Measured local file sizes: `public/Logo2.png` 15,175,937 bytes; `Logo.png` 6,160,944 bytes; `bg3.png` 1,997,937 bytes; `BG.png` 1,980,516 bytes; `bg4.png` 1,885,857 bytes. Logo2 is used in header, footer and favicon. These are file sizes, not observed transferred bytes; compression/cache are unknown. Eager component imports and shared CSS in `src/main.js`, external Font Awesome stylesheet and absent explicit image lazy loading are opportunities requiring network measurement. Inspect resource timing, actual responsive image usage, JS/CSS bundles, font loading, caching, duplication and unused code after a successful build. Capture environment, throttling and repeat runs; INP requires suitable field data.


## Phase 0B build and asset evidence
Successful build outside the sandbox: Vite reported 4.79 seconds, CSS 34.47 kB (gzip 7.21 kB), JS 450.27 kB (gzip 126.62 kB). These are build sizes, not observed network transfers. Logo2 and Logo are each 6250 x 6250 pixels; bg3 and bg4 are 1376 x 768; BG is 1408 x 768. No browser performance or actual transfer measurements obtained.
