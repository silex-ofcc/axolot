"""Gera um único arquivo HTML (dist/axolot.html) a partir de index.html + css + js.

Uso:  python3 scripts/build.py
O arquivo gerado pode ser aberto direto no navegador ou publicado como artefato.
"""
import pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
index = (RAIZ / "index.html").read_text(encoding="utf-8")
css = (RAIZ / "css" / "styles.css").read_text(encoding="utf-8")
js = (RAIZ / "js" / "app.js").read_text(encoding="utf-8")

index = index.replace('<link rel="stylesheet" href="css/styles.css">', f"<style>\n{css}\n</style>")
index = index.replace('<script src="js/app.js"></script>', f"<script>\n{js}\n</script>")
assert "css/styles.css" not in index and "js/app.js" not in index, "Referência não substituída"

saida = RAIZ / "dist" / "axolot.html"
saida.parent.mkdir(exist_ok=True)
saida.write_text(index, encoding="utf-8")
print(f"OK: {saida} ({saida.stat().st_size // 1024} KB)")
