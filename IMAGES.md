# Images needed in `public/images/`

The build references these files. Copy them from the WordPress `wp-content/uploads/` folder
and rename where noted. Until they are present the pages render with empty image slots.

| File in `public/images/` | Source in `wp-content/uploads/` |
|---|---|
| alternative-hvac-solutions-logo.png | 2019/10/Alternative_HVAC_logo-1.png |
| mitsubishi-electric-logo.png | 2026/10/mitsubishi-electric-logo.png |
| mitsubishi-electric-logo-reverse.png | 2026/10/mitsubishi-electric-logo-reverse.png |
| mitsubishi-diamond-contractor-elite-logo.png | 2026/10/mitsubishi-diamond-contractor-elite-logo.png |
| mitsubishi-wall-mounted-heat-pump-homeowners.jpg | 2026/10/ (home hero) |
| mitsubishi-heat-pump-installation-san-carlos.jpg | 2026/10/ (Mitsubishi hub hero) |
| mitsubishi-hyper-heat-outdoor-unit-install.jpg | 2026/10/ |
| mitsubishi-ductless-wall-unit-living-room.jpg | 2026/10/ |
| mitsubishi-multi-zone-system-home.jpg | 2026/10/ |
| mitsubishi-ceiling-cassette-kitchen.jpg | 2026/10/ |

`og-default.png` is a generated placeholder social image; replace it once the logo is in.
After the originals are in, images move to `src/assets/` so Astro can emit AVIF/WebP at
the right sizes with real width and height.
