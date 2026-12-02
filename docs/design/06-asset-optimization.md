# Asset optimization

Original Logo2.png is retained: 6250 x 6250 RGBA, 15,175,937 bytes. Derived 512 x 512 transparent WebP is 63,750 bytes and is used by header, footer and auth. 96 x 96 PNG favicon is 11,035 bytes. A 512 x 512 PNG fallback is 165,538 bytes. These are file sizes, not measured network transfers. Logo artwork is retained; full-resolution originals remain in public. Visual output and actual transfer behavior require browser review.
## Visual refinement

Shared BrandLogo uses a WebP source and PNG fallback in native picture markup. Header, footer and auth give the picture a proportional fixed container; its nested image uses width and height 100% with object-fit contain. The original 512-by-512 attributes and prior footer height-only sizing caused conflicting layout dimensions; source assets and aspect ratio remain intact. Visual rendering is pending owner review.
