// Configure marked.js
marked.setOptions({
  breaks: true,
  highlight: function (code, lang) {
    try {
      return hljs.highlightAuto(code, lang ? [lang] : undefined).value;
    } catch {
      return code;
    }
  },
});

const mdInput = document.getElementById("md-input");
const preview = document.getElementById("preview");
const loadSampleBtn = document.getElementById("load-sample");
const exportBtn = document.getElementById("export-html");
const clearBtn = document.getElementById("clear");
const importInput = document.getElementById("import-md");

function renderMarkdown(text) {
  preview.innerHTML = marked.parse(text);
  document.querySelectorAll("#preview pre code").forEach(block =>
    hljs.highlightElement(block)
  );
}

mdInput.addEventListener("input", () => renderMarkdown(mdInput.value));

loadSampleBtn.addEventListener("click", async () => {
  try {
    const res = await fetch("assets/sample.md");
    const text = await res.text();
    mdInput.value = text;
    renderMarkdown(text);
  } catch {
    const fallback = `# 👋 Hello, I'm Lata Suryavanshi

## 💼 About Me
Web Developer and Data Science enthusiast with experience in HTML, CSS, JS, and Python tools.

## 🚀 Projects
- **Mini Developer Portfolio Generator**
- **Movie Recommendation System**
- **Sensor Guided Robotics**`;
    mdInput.value = fallback;
    renderMarkdown(fallback);
    alert("⚠️ Could not load 'sample.md'. Showing default example instead.");
  }
});

clearBtn.addEventListener("click", () => {
  mdInput.value = "";
  renderMarkdown("");
});

importInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    mdInput.value = ev.target.result;
    renderMarkdown(ev.target.result);
  };
  reader.readAsText(file);
});

exportBtn.addEventListener("click", () => {
  const portfolioHTML = marked.parse(mdInput.value);

  const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Portfolio</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/default.min.css">
  <style>
    body { font-family: Inter, Arial, Helvetica, sans-serif; background: #fff; color: #111; padding: 24px; max-width: 900px; margin: auto; line-height: 1.6; }
    pre { background: #111; color: #eee; padding: 10px; border-radius: 8px; overflow: auto; }
    code { background: #f2f2f2; padding: 3px 5px; border-radius: 4px; }
  </style>
</head>
<body>
${portfolioHTML}
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/highlight.min.js"></script>
  <script>document.querySelectorAll("pre code").forEach(block => hljs.highlightElement(block));</script>
</body>
</html>`;

  const blob = new Blob([htmlTemplate], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio.html";
  a.click();
  URL.revokeObjectURL(url);
});

// Initialize empty preview
renderMarkdown("");
