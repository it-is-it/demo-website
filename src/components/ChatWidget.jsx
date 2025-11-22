import { useEffect } from "react";

/**
 * Floating chat widget.
 * - If you have Tawk.to IDs, pass them as props to load the real chat widget.
 * - Otherwise, it shows a floating contact button that links to the Contact page.
 *
 * Usage in App.jsx:
 *   <ChatWidget tawkPropertyId="YOUR_PROPERTY_ID" tawkWidgetId="YOUR_WIDGET_ID" />
 */
export default function ChatWidget({ tawkPropertyId = "", tawkWidgetId = "" }) {
  useEffect(() => {
    if (!tawkPropertyId || !tawkWidgetId) return;

    // Prevent multiple injections during HMR
    if (document.getElementById("tawk-script")) return;

    const s1 = document.createElement("script");
    s1.id = "tawk-script";
    s1.async = true;
    s1.src = `https://embed.tawk.to/${tawkPropertyId}/${tawkWidgetId}`;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    document.body.appendChild(s1);
    return () => {
      // do not remove the script on unmount to keep session; leave as is
    };
  }, [tawkPropertyId, tawkWidgetId]);

  // Fallback round contact button if tawk IDs are not set
  if (!tawkPropertyId || !tawkWidgetId) {
    return (
      <a
        href="/contact-us"
        aria-label="Open contact page"
        style={{
          position: "fixed",
          right: 20,
          bottom: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          background: "#ff3b30",
          color: "#fff",
          display: "grid",
          placeItems: "center",
          boxShadow: "0 6px 16px rgba(0,0,0,.25)",
          textDecoration: "none",
          zIndex: 1000,
        }}
      >
        <span style={{ fontSize: 22, lineHeight: 1 }}>&#9993;</span>
      </a>
    );
  }

  // When tawk is loaded, their script will render its own launcher; keep a small spacer for layout safety
  return (
    <div style={{ position: "fixed", right: 20, bottom: 24, zIndex: 999 }} />
  );
}
