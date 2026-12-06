## TEST AGENT PROMPT – IMAGE INTEGRATION RULES ##
- Always use base64-encoded images or real image files for tests.
- Accepted formats: JPEG, PNG, WEBP only.
- Do not upload blank, solid-color, or uniform-variance images. Images must contain real visual features (text, edges, shapes).
- If the image is animated, extract the first frame only.
- Resize large images to reasonable bounds.
- For DarkShield: generate a PNG with PIL that draws e-commerce text like "Only 2 left in stock! Hurry up", "Convenience fee Rs 49", "No thanks, I don't want savings", "Flash Sale 90% OFF" on a colored background with shapes.
