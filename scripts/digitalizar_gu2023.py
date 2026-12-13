#!/usr/bin/env python3
"""Digitaliza las líneas punteadas de la figura 3(a) de Gu et al. (2023), p. 473, desde los vectores del PDF.

Las líneas punteadas son la predicción de la ecuación (7) que publican los autores. Se extraen sus
coordenadas exactas (no a ojo): pdftocairo convierte la página a SVG, se calibra el eje y logarítmico
con las seis marcas mayores (0,75 a 1,0) por mínimos cuadrados y se convierte cada línea a WER_norm.

Uso: python3 scripts/digitalizar_gu2023.py "<ruta al PDF de Gu et al. 2023>"
Requiere pdftocairo (poppler). El PDF no se incluye en el paquete por derechos de autor; es de acceso
abierto en https://www.isca-archive.org/interspeech_2023/gu23c_interspeech.html
"""
import json, math, re, subprocess, sys, tempfile, os

def digitalizar(pdf):
    with tempfile.TemporaryDirectory() as d:
        svg = os.path.join(d, 'p3.svg')
        subprocess.run(['pdftocairo', '-svg', '-f', '3', '-l', '3', pdf, svg], check=True)
        s = open(svg, encoding='utf-8').read()
    # Marcas mayores del eje y del panel (a): segmentos horizontales cortos en x = 53,99775
    marcas = sorted(float(y) for y in re.findall(r'd="M 53\.99775 ([\d.]+) L 50\.503056 \1 "', s))
    assert len(marcas) == 6, f'se esperaban 6 marcas y hay {len(marcas)}'
    valores = [0.75, 0.8, 0.85, 0.9, 0.95, 1.0]
    xs = [math.log10(v) for v in valores]; n = 6
    mx, my = sum(xs) / n, sum(marcas) / n
    B = sum((x - mx) * (y - my) for x, y in zip(xs, marcas)) / sum((x - mx) ** 2 for x in xs); A = my - B * mx
    residuo = max(abs(A + B * x - y) for x, y in zip(xs, marcas))
    # Líneas punteadas horizontales del panel (a): de x = 53,99775 a x = 218,153508
    lineas = sorted((float(y) for y in re.findall(r'd="M 53\.99775 ([\d.]+) L 218\.153508 \1 "', s)), reverse=True)
    assert len(lineas) == 6, f'se esperaban 6 líneas y hay {len(lineas)}'
    horas = [300, 900, 2900, 9100, 28800, 95300]   # leyenda de la figura 3, p. 473
    puntos = [{'D': h, 'wer_norm': round(10 ** ((y - A) / B), 6)} for h, y in zip(horas, lineas)]
    return {'puntos': puntos, 'calibracion': {'A': A, 'B': B, 'residuo_max_marcas': residuo}}

if __name__ == '__main__':
    print(json.dumps(digitalizar(sys.argv[1]), indent=1))
