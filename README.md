# Penda AI — The Digital Human Laboratory

> **AI-Powered Digital Human Simulation Platform** where students, researchers, and healthcare professionals visualize and simulate human biology, pharmacology, and drug kinetics in real-time 3D.

![Penda AI Visual Identity](https://img.shields.org/badge/Visual_Identity-Clinical_Lab_Lemon_Green-d6f92c?style=for-the-badge)
![License](https://img.shields.org/badge/License-MIT-blue.svg?style=for-the-badge)

---

## 🔬 Key Features & Modules

- **3D WebGL Cardiac Simulation Engine**:
  - Powered by 3D Wavefront OBJ models from [`webgl-heart`](https://github.com/epihel/webgl-heart.git) and multi-stage hemodynamic kinetics from [`CARdiFlow`](https://github.com/Zai-shen/CARdiFlow.git).
  - Wet-glistening myocardium surface shading with specular highlights and warm subsurface illumination.
  - Interactive 360-degree mouse `OrbitControls` rotation, zoom, and camera reset.
  - Live 4-chamber cardiac valve controller status badges (**Tricuspid**, **Pulmonary**, **Mitral**, **Aortic**) updating `OPEN` vs `CLOSED`.
  - Real-time pulse rate slider ($40 - 160 \text{ BPM}$) with dynamic telemetry recalculation ($CO = SV \times HR$, Stroke Volume, Coronary Perfusion, Flow Velocity).

- **Patient Pharmacokinetics & Dose Simulation**:
  - Dynamic dose rate and age sliders recalculating real-time physiological response.

- **Hero Use Case: 7-Stage Drug Journey Stepper**:
  - Interactive stage-by-stage walkthrough of administration, GI absorption, hepatic first-pass metabolism, plasma concentration curves, and renal excretion.

- **High-Conversion Waitlist CTA**:
  - Signature dark lab panel (`#0B140E`) with institutional email validation, loading states, waitlist position counter, and copyable referral link generator.

---

## 🎨 Visual Design System

- **Background**: Pure White (`#FFFFFF`) and Warm Off-White (`#FAFAF3`).
- **Primary Accent**: Lemon Green (`#D6F92C`).
- **Deep Ink Text**: Near-black (`#12160F`).
- **Muted Body Text**: Soft Sage-Grey (`#6B7A6E`).
- **Typography**: Geometric Sans (*Plus Jakarta Sans*) + Monospace (*JetBrains Mono*).

---

## 🚀 Quick Start

Simply clone the repository and serve statically using any web server:

```bash
git clone https://github.com/muwagunprecious/penda-waitlist.git
cd penda-waitlist

# Serve locally (Python example)
python -m http.server 8080
```

Open `http://localhost:8080` in your web browser.

---

## 📁 Repository Structure

```
├── index.html        # Main semantic HTML5 markup
├── styles.css        # Vanilla CSS design tokens & responsive layouts
├── app.js            # Three.js 3D WebGL engine & interactive UI logic
└── assets/
    └── webgl_heart/  # 3D OBJ heart meshes & texture maps
```

---

## 📄 License

Distributed under the MIT License.
