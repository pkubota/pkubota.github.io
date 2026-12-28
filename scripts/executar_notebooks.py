"""Executa os notebooks de notebooks/fonte e grava, em notebooks/, o .ipynb executado e o .html estatico (somente ASCII)."""
import pathlib, sys
import nbformat
from nbconvert import HTMLExporter
from nbconvert.preprocessors import ExecutePreprocessor

raiz = pathlib.Path(__file__).resolve().parent.parent
fonte, saida = raiz / "notebooks" / "fonte", raiz / "notebooks"
falhas = 0
for nbp in sorted(fonte.glob("*.ipynb")):
    nb = nbformat.read(nbp, as_version=4)
    try:
        ExecutePreprocessor(timeout=600, kernel_name="python3").preprocess(nb, {"metadata": {"path": str(fonte)}})
    except Exception as e:
        print("FALHA em", nbp.name, ":", e); falhas += 1; continue
    nbformat.write(nb, saida / nbp.name)
    html, _ = HTMLExporter().from_notebook_node(nb)
    (saida / (nbp.stem + ".html")).write_text(html.encode("ascii", "xmlcharrefreplace").decode("ascii"), encoding="ascii")
    print("ok:", nbp.name)
sys.exit(1 if falhas else 0)
