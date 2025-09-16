# Nouvil Site

A parallax scrolling website created with HTML, CSS, and JavaScript. This project features a dynamic background with layered images (stars, moon, mountains, river, and boat) that move at different speeds during scrolling, along with a gradient overlay effect. The design aims to create an immersive cosmic/night sky experience, blending artistic visuals with smooth interactivity.

## Live Demo
Check out the live version here: [https://nouvil-site.netlify.app/](https://nouvil-site.netlify.app/)

## Features
- **Parallax Scrolling Effect Using JavaScript:**
  - Implements a dynamic parallax effect where layered images (stars, moon, mountains, river, and boat) move at varying speeds based on the scroll position (`window.scrollY`).
  - Customizable speed multipliers (e.g., stars move at 0.25x, moon at 4x) to simulate depth and distance.
  - Smooth animations triggered by the `onscroll` event, enhancing the 3D-like visual experience.
- **Responsive Design with CSS Flexbox:**
  - Utilizes Flexbox for the header navigation to center and space out menu items responsively across different screen sizes.
  - Ensures the main section aligns content (e.g., the "Nouvil" text) centrally using `justify-content` and `align-items`.
  - Adapts layout for mobile devices with inherent Flexbox flexibility, though additional media queries can be added.
- **Gradient Overlay Using CSS Pseudo-Elements (`::after`):**
  - Applies a linear gradient (`#200016` to transparent) at the bottom of the main section to create a smooth transition, hiding any content gaps.
  - Uses `position: absolute` and `bottom: 0` to position the overlay precisely, with a configurable height (e.g., 100px).
  - Enhances the visual flow by blending the parallax layers with the background gradient.
- **Fixed Header Navigation:**
  - Implements a sticky header with `position: fixed` and `z-index: 100` to remain visible during scrolling.
  - Includes hover effects on navigation links (background turns white, text turns dark) for better user interaction.
  - Uses Flexbox to align the logo and navigation menu symmetrically.
- **Dynamic Text Animation:**
  - The "Nouvil" title scales its font size dynamically with scroll position, starting at 30px and growing with `value + 'px'`.
  - Includes conditional logic to fix the font size at 68px when scroll exceeds 68px, and hides the text after 538px for a dramatic effect.
  - Adds a `fixed` position at certain scroll thresholds to keep the text in view.
- **Background Color Transition:**
  - Changes the main section's background gradient from `#200016, #150830` to `#536ea3, #10001f` when scroll exceeds 130px, creating a day-to-night transition effect.
  - Ensures a seamless visual shift using JavaScript to manipulate the `style.background` property.
- **Image Optimization and Layering:**
  - Leverages WebP images for lightweight, high-quality visuals (stars, moon, mountains, river, boat).
  - Uses `object-fit: cover` and `height: 120vh` to ensure images fill the viewport, with `position: absolute` for overlapping layers.
  - Applies `mix-blend-mode: screen` to the moon for a glowing effect, enhancing the cosmic theme.
- **Content Section:**
  - Provides a dedicated section with placeholder lorem ipsum text, styled with padding and margins for readability.
  - Supports easy replacement with real content (e.g., about page or product details) without altering the design.
- **Cross-Browser Compatibility:**
  - Designed with standard HTML5, CSS3, and vanilla JavaScript to work across modern browsers (Chrome, Firefox, Edge, Safari).
  - Includes a viewport meta tag (`width=device-width, initial-scale=1.0`) for responsive scaling.
- **Performance Considerations:**
  - Minimizes reflows by updating styles directly via JavaScript (`style.top`, `style.left`) rather than complex DOM manipulations.
  - Uses lightweight event handling (`onscroll`) instead of heavier frameworks.

