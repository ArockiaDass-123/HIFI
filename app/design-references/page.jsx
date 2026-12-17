import Image from "next/image";
import fs from "fs";
import path from "path";

export const metadata = { title: "Design References | HIFI Pay" };

function collect(dir, base = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const rel = path.join(base, e.name);
    if (e.isDirectory()) files.push(...collect(path.join(dir, e.name), rel));
    else if (/\.(png|jpg|jpeg|webp)$/i.test(e.name)) files.push(rel.replace(/\\/g, "/"));
  }
  return files.sort();
}

export default function DesignReferencesPage() {
  const root = path.join(process.cwd(), "public", "design-references");
  const files = fs.existsSync(root) ? collect(root) : [];

  return (
    <main style={{ padding: 24, fontFamily: "Poppins, Arial, sans-serif", background: "#fff", color: "#111012" }}>
      <h1 style={{ margin: "0 0 8px", fontSize: 28 }}>Design references (from your assets)</h1>
      <p style={{ margin: "0 0 24px", color: "#4b5563", maxWidth: 900 }}>
        These are the Figma-exported reference images you provided. They are bundled into the project so developers can compare
        implementation vs. design. This page is a dev/reference aid, not a merchant route.
      </p>
      {files.length === 0 ? <p>No reference images found in <code>public/design-references</code>.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))", gap: 20 }}>
        {files.map((file) => (
          <figure key={file} style={{ margin: 0, border: "1px solid #e5e9eb", borderRadius: 8, padding: 12, background: "#fafafa" }}>
            <figcaption style={{ fontSize: 13, color: "#252c32", marginBottom: 10, wordBreak: "break-word" }}>{file}</figcaption>
            {/* Use img for natural dimensions; these are static local reference assets. */}
            <img src={`/design-references/${file.split("/").map(encodeURIComponent).join("/")}`} alt={file} style={{ width: "100%", height: "auto", display: "block", background: "#fff" }} />
          </figure>
        ))}
      </div>
    </main>
  );
}
