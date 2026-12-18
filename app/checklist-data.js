export const sections = [
  {
    name: "Layout & Styling",
    checks: [
      "Match the approved design for spacing, typography, colors, and alignment.",
      "Check the layout at mobile, tablet, and desktop widths.",
      "Check long text, empty content, and narrow containers for clipping or overflow.",
      "Verify hover, focus, active, and disabled states."
    ]
  },
  {
    name: "Components & Forms",
    checks: [
      "Test interactions such as menus, tabs, dialogs, and accordions.",
      "Check loading, empty, error, and success states where they apply.",
      "Use clear labels, input types, validation messages, and submission feedback.",
      "Prevent duplicate submissions while a request is in progress.",
      "Verify that links and buttons perform the expected action."
    ]
  },
  {
    name: "Accessibility",
    checks: [
      "Use semantic HTML and a logical heading order.",
      "Check keyboard navigation, visible focus, and focus order.",
      "Give meaningful images alt text and use empty alt text for decorative images.",
      "Check text and control contrast, and avoid using color alone to convey meaning.",
      "Verify labels and error messages are associated with their inputs.",
      "Check the layout at 200% zoom and respect reduced-motion preferences."
    ]
  },
  {
    name: "Images & Performance",
    checks: [
      "Serve appropriately sized images and use WebP or AVIF where supported.",
      "Set image dimensions to prevent layout shifts.",
      "Lazy-load off-screen images and load the main hero image promptly.",
      "Check that fonts and UI assets load without missing or duplicate requests.",
      "Check for slow rendering and unexpected layout shifts."
    ]
  },
  {
    name: "Browser & Code Checks",
    checks: [
      "Test the UI in supported browsers and on a touch device.",
      "Check the console for errors and the Network panel for missing assets.",
      "Remove unused CSS, scripts, and imports.",
      "Follow project conventions and reuse shared components and styles.",
      "Verify the rendered page title and meta tags when they are part of the UI task."
    ]
  },
  {
    name: "AEM UI",
    checks: [
      "Compare AEM Author Preview and Publish for layout, styles, and interactions.",
      "Test dialog content, empty fields, long text, and rich text output.",
      "Check image crops and layout in narrow and wide responsive grid columns.",
      "Verify that component variants and multiple instances work independently.",
      "Check that author controls and placeholders remain usable and ClientLib assets load."
    ]
  }
];

export const statuses = ["Done", "Needs Fix", "N/A"];
