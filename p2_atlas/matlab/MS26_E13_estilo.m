function S = MS26_E13_estilo()
%MS26_E13_ESTILO  Paleta y tipografía comunes de las láminas del Atlas.
%   Paleta categórica validada para daltonismo (azul, naranja, violeta) más un gris neutro
%   para el régimen sin cambio; los ciclos usan una rampa secuencial de un solo tono.
S.gris    = [0.80 0.82 0.85];   % estancamiento
S.azul    = [0.145 0.490 0.878];% despegue útil           #257de0
S.naranja = [0.957 0.447 0.188];% contaminación           #f47230
S.violeta = [0.416 0.298 0.886];% biestabilidad           #6a4ce2
S.ciclos  = [linspace(0.62,0.05,7)' linspace(0.88,0.36,7)' linspace(0.80,0.30,7)']; % período 2..8
S.caos    = [0.15 0.15 0.15];
S.tinta   = [0.10 0.10 0.12];
S.tenue   = [0.40 0.40 0.45];
S.mapa    = [S.gris; S.azul; S.naranja; S.violeta; S.ciclos; S.caos];
S.etiquetas = {'Estancamiento','Despegue útil','Contaminación','Biestabilidad', ...
               'Ciclo 2','Ciclo 3','Ciclo 4','Ciclo 5','Ciclo 6','Ciclo 7','Ciclo 8','Aperiódico'};
S.fuente  = 'Helvetica';
set(groot, 'defaultAxesFontName', S.fuente, 'defaultTextFontName', S.fuente, ...
    'defaultAxesFontSize', 11, 'defaultAxesTickDir', 'out', 'defaultAxesBox', 'off', ...
    'defaultAxesXColor', S.tenue, 'defaultAxesYColor', S.tenue, ...
    'defaultFigureColor', 'w', 'defaultAxesColor', 'w', 'defaultLineLineWidth', 1.6);
end
