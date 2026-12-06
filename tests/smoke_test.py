"""Teste de fumaça: abre todas as telas e falha se houver erro de JavaScript.

Requisitos:  pip install playwright && playwright install chromium
Uso:         python3 tests/smoke_test.py
"""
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
