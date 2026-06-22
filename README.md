# Growvan Realty — Dynamic Hero Page

A premium, highly interactive real estate hero landing page featuring a cinematic intro transition and a luxurious dark forest green and gold aesthetic.

---

## 🎬 Intro Video & Transition Demo

The website opens with a full-screen, cinematic video of a real estate broker showing a couple a room. When the video ends (or the user clicks **Skip Intro**), the container collapses circularly, morphs into the brand logo, runs a shimmering gold sheen animation, and fades out to reveal the main real estate listings platform.

---

## 🛠️ Tech Stack

This project was built from scratch utilizing the following technologies:

*   **Structure**: Semantic **HTML5** for layout, SEO metadata, and video integration.
*   **Styling**: Vanilla **CSS3** utilizing custom keyframe animations (for the gold shimmer sheen and circular clip-path video collapse), flex/grid layouts, responsive media queries, and glassmorphism.
*   **Logic**: Vanilla **JavaScript (ES6+)** for transition timers, auto-scrolling showcase slider controls, and dynamic filter updates.
*   **Assets**:
    *   **Pexels/Ironboard S3 CDN**: Cinematic video source.
    *   **Pillow (Python)**: Local image processing script (`logo_processor.py`) used to convert the solid white logo background to a clean, transparent PNG.
    *   **Imagen (AI)**: High-resolution property showcase imagery (Penthouse, Villa, Bedroom).

---

## 🚀 How to Run Locally

### Option 1: Direct File Launch
1. Open the project folder `growvan-realty`.
2. Double-click the `index.html` file to run it directly in any modern web browser.

### Option 2: Local HTTP Server (Recommended)
To run the project over a local server:
```bash
# Navigate to the folder
cd growvan-realty

# Start a python HTTP server
python -m http.server 8000
```
Then, open **`http://localhost:8000`** in your browser.
