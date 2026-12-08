# Images

Originals copied from the WordPress `wp-content/uploads/` folder live in `assets-src/`.
`python3 scripts/optimize-images.py` (needs Pillow) converts them to WebP in `public/images/`
and prints each file's width and height for the markup.

To add an image: drop the original in `assets-src/`, run the script, reference
`/images/<name>.webp` with the printed width and height.

`og-default.png` is a generated placeholder social image; replace it with a designed one.
The home page and the Mitsubishi hub currently share the same hero photo (different crops).
