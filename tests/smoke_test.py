"""Teste de fumaça: abre todas as telas e falha se houver erro de JavaScript.

Requisitos:  pip install playwright && playwright install chromium
Uso:         python3 tests/smoke_test.py
"""
import hashlib
import json
import pathlib
from playwright.sync_api import sync_playwright

ARQUIVO = pathlib.Path(__file__).resolve().parent.parent / "dist" / "axolot.html"
ROTAS = ["inicio", "videos", "explorar", "comunidades", "mensagens", "notificacoes",
         "studio", "perfil", "config", "personalizar", "resultados", "criarcom",
         "lista/seguidores", "assistir/7", "perfil/lobo"]


def main():
    erros = []
    with sync_playwright() as p:
        navegador = p.chromium.launch()

        pagina = navegador.new_page()
        pagina.goto(ARQUIVO.as_uri())
        pagina.evaluate("lgSheet()")
        pagina.locator('[data-a="lgt"][data-i="signup"]').click()
        pagina.locator("#lgn").fill("Conta Demo")
        pagina.locator("#lgu").fill("contademo")
        pagina.locator("#lgb").fill("1990-01-01")
        senha = "SenhaUnicaDeTeste-2026"
        pagina.locator("#lgp").fill(senha)
        pagina.locator("form[data-f='lgform'] .lg-main").click()
        pagina.wait_for_function(
            "() => { const d = JSON.parse(localStorage.getItem('axolot-v4') || '{}'); return !!(d.acc && d.acc.ph); }",
            timeout=15000,
        )
        credencial = pagina.evaluate("JSON.parse(localStorage.getItem('axolot-v4')).acc")
        if not credencial["ph"].startswith("pbkdf2-sha256$600000$"):
            erros.append("senha local sem PBKDF2 e salt")
        if "h" in credencial or senha in str(credencial):
            erros.append("credencial em formato legado ou senha em texto puro")
        pagina.close()

        pagina = navegador.new_page()
        senha_legada = "SenhaLegadaDeTeste-2026"
        hash_legado = hashlib.sha256(f"axolot:legado:{senha_legada}".encode()).hexdigest()
        estado_legado = json.dumps({
            "acc": {
                "user": "legado",
                "name": "Conta legada",
                "birth": "1990-01-01",
                "teen": False,
                "h": hash_legado,
                "in": False,
            }
        })
        pagina.add_init_script(f"localStorage.setItem('axolot-v4', {json.dumps(estado_legado)});")
        pagina.goto(ARQUIVO.as_uri())
        pagina.evaluate("lgSheet()")
        pagina.locator("#lgu").fill("legado")
        pagina.locator("#lgp").fill(senha_legada)
        pagina.locator("form[data-f='lgform'] .lg-main").click()
        pagina.wait_for_function(
            "() => { const d = JSON.parse(localStorage.getItem('axolot-v4') || '{}'); return !!(d.acc && d.acc.ph); }",
            timeout=15000,
        )
        credencial_legada = pagina.evaluate("JSON.parse(localStorage.getItem('axolot-v4')).acc")
        if "h" in credencial_legada or not credencial_legada["ph"].startswith("pbkdf2-sha256$600000$"):
            erros.append("hash legado não foi migrado para PBKDF2")
        pagina.close()

        for largura, altura in [(1280, 860), (390, 844)]:
            pagina = navegador.new_page(viewport={"width": largura, "height": altura})
            pagina.on("pageerror", lambda e: erros.append(str(e)))
            pagina.goto(ARQUIVO.as_uri())
            pagina.wait_for_timeout(500)
            for rota in ROTAS:
                pagina.evaluate(f"location.hash='#/{rota}'")
                pagina.wait_for_timeout(300)
                estouro = pagina.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                if estouro > 2:
                    erros.append(f"{largura}px /{rota}: estouro horizontal de {estouro}px")
            pagina.close()
        navegador.close()
    if erros:
        print("FALHOU:")
        for e in erros:
            print(" -", e)
        raise SystemExit(1)
    print(f"OK: {len(ROTAS)} telas em desktop e celular, sem erros")


if __name__ == "__main__":
    main()
