# Gooey 3D Card Magic

A complete responsive reconstruction of the supplied 13.33-second video.

## What the video shows
- Main title: **GOOEY 3D CARD MAGIC**
- Two animated cards:
  - **Gooey Card** — white card, purple liquid blobs, G logo, Creative UI tag, descriptive copy and Explore button.
  - **Liquid Hover** — orange card, X logo, Modern Motion tag, descriptive copy and View More button.
- Dark code preview panels with HTML and CSS.
- Final **COMMENT CARD** sample and Follow for More CSS Magic / Subscribe footer.

## Implemented effects and interactions
- Purple and orange animated blob shapes using CSS transforms and changing organic border-radius values.
- Hover 3D tilt, lift and depth.
- Pointer-following tilt based on cursor position.
- Smooth liquid blob transitions.
- Card action buttons toggle a selected state.
- Responsive desktop/mobile layout and reduced-motion support.
- No external dependencies or remote assets.

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
gooey-3d-card-magic/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video clearly shows the HTML structure for `.card purple`, `.gooey`, three `.blob` elements, `.content`, `.top`, `.logo`, `.tag`, `.bottom`, heading, paragraph and button. The CSS preview visibly includes hover transforms and organic `border-radius` values for blob shapes. Those patterns are reflected in this implementation. The small source panels do not expose every original line, so this is a complete runnable reconstruction, not a byte-for-byte extraction.
