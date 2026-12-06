#!/usr/bin/env python3
"""Testes do motor de análise do Spruce Review, no Chromium sem ecrã.

Uso (na raiz do repositório):
  node modern/review-standalone/build.mjs
  python3 modern/review-standalone/testes/correr.py
Carrega review/app/Spruce-Review.html (file://), corre os casos de casos.mjs e sai com 1 se algum falhar.
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
PAGINA = RAIZ / 'review' / 'app' / 'Spruce-Review.html'
CASOS = (AQUI / 'casos.mjs').read_text(encoding='utf-8')

CORRE = """() => RV_TESTES.map(t => { try { const x = t.f(); return {nome: t.nome, ok: true, info: x == null ? '' : String(x)} }
  catch (e) { return {nome: t.nome, ok: false, info: String(e && e.stack || e).split('\\n').slice(0, 3).join(' | ')} } })"""


def main():
    if not PAGINA.exists():
        print('Falta', PAGINA, '- correr primeiro: node modern/review-standalone/build.mjs')
        return 2
    erros_pag = []
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page()
        pg.on('pageerror', lambda e: erros_pag.append(str(e)))
        pg.goto(PAGINA.as_uri())
        pg.wait_for_function("typeof rvAnalisarDados === 'function' && typeof rvEnunCurso === 'function'", timeout=15000)
        pg.evaluate(CASOS)
        res = pg.evaluate(CORRE)
        nav.close()
    falhas = 0
    for r in res:
        print(('ok    ' if r['ok'] else 'FALHA ') + r['nome'] + (' — ' + r['info'] if r['info'] else ''))
        falhas += not r['ok']
    for e in erros_pag:
        print('erro na página:', e)
    print(f'{len(res) - falhas}/{len(res)} casos passaram')
    return 1 if falhas or erros_pag else 0


if __name__ == '__main__':
    sys.exit(main())
