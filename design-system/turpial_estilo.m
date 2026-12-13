function S = turpial_estilo()
%TURPIAL_ESTILO  Estilo de figuras del Design System TURPIAL v1.3.0 para el Atlas en MATLAB.
%   S = turpial_estilo() devuelve colores (RGB 0..1), fuente y grosores, y fija los valores
%   por defecto de groot para que todas las láminas del Atlas TURPIAL hablen igual.
%   Colores de fenómeno fijos del curso: c1s, c1n, c2s, c2n (guía W3-2, sección 7.2).
%   Estable = línea continua, inestable = discontinua: el significado no depende solo del color.
%   un paquete M&S 2026-II · PROTOPIA

hex = @(h) sscanf(h(2:end), '%2x%2x%2x', [1 3]) / 255;
S.plumaje     = hex('#1B1917');   % texto, ejes y curva principal
S.pico        = hex('#4A6274');   % secundario, datos (gris azulado del pico)
S.amarillo    = hex('#F5B718');   % acento de marca (rellenos)
S.ocreTxt     = hex('#7A5600');   % acento para texto
S.fondo       = hex('#F4F6F8');
S.tenue       = hex('#5C5750');
S.borde       = hex('#E3E6EA');
S.estable     = hex('#1E7A55');  S.lineaEstable   = '-';
S.inestable   = hex('#B42D3C');  S.lineaInestable = '--';
S.bifurcacion = hex('#6A4BA3');
S.alerta      = hex('#A35200');
S.c1s = hex('#2A7DB8'); S.c1n = hex('#B5801E'); S.c2s = hex('#7C6BB0'); S.c2n = hex('#C2566B');
S.fuente = 'Plus Jakarta Sans';
if ~any(strcmp(listfonts, S.fuente)), S.fuente = 'Helvetica'; end
S.grosor = 1.8; S.dpi = 300;
S.respaldo = 'un paquete M&S 2026-II · PROTOPIA';

set(groot, 'defaultAxesFontName', S.fuente, 'defaultTextFontName', S.fuente, ...
    'defaultAxesFontSize', 11, 'defaultAxesXColor', S.plumaje, 'defaultAxesYColor', S.plumaje, ...
    'defaultAxesColorOrder', [S.plumaje; S.pico; S.ocreTxt; S.estable; S.inestable; S.bifurcacion], ...
    'defaultLineLineWidth', S.grosor, 'defaultFigureColor', 'w', 'defaultAxesBox', 'off', ...
    'defaultAxesTickDir', 'out', 'defaultAxesGridColor', S.borde, 'defaultAxesGridAlpha', 1);
end
