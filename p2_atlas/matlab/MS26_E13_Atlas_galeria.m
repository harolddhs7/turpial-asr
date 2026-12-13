%% MS26_E13_Atlas_galeria.m · Lámina A5 · galería de regímenes
% Una serie de rondas de autoentrenamiento por cada región del Atlas. La ronda 0 es el maestro
% entrenado solo con las D horas transcritas (e0 = H(D)), salvo la curva optimista del panel 3.
carpeta = fileparts(mfilename('fullpath')); addpath(carpeta);
S = MS26_E13_estilo(); p = MS26_E13_parametros(); A0 = MS26_E13_analitica(0, p); A1 = MS26_E13_analitica(p.s, p);

% Fold superior con theta = 37 y s = 1 (para el frenado crítico)
Df = []; for c = 1:numel(A1.fold), C = A1.fold(c); d = C.theta - p.theta; k = find(d(1:end-1).*d(2:end) < 0); Df = [Df C.D(k)]; end %#ok<AGROW>
Dup = max(Df);
th3 = mean([A0.thk(60,1) A0.thk(60,2)]);       % centro de la lengüeta de período 3
casos = { ...
  'Estancamiento',              10,  30,  0,  S.gris*0.75,  'la compuerta nunca se abre'; ...
  'Despegue útil',              10,  45,  0,  S.azul,       'baja de 43,4 a 34,5 %'; ...
  'Biestabilidad',              10,  40,  0,  S.violeta,    'el inicio decide el destino'; ...
  'Contaminación',              60,  40,  0,  S.naranja,    'el lazo empeora al modelo'; ...
  'Ciclo de período 3',         60,  th3, 0,  S.ciclos(4,:),'abrir, contaminar, cerrar'; ...
  'Frenado crítico (suave)',  Dup*1.0005, p.theta, p.s, S.tinta, 'meseta larga junto al fold'};
N = 40; n = 0:N;
f = MS26_E13_figura(30, 15);
t = tiledlayout(f, 2, 3, 'TileSpacing','compact','Padding','compact');
for i = 1:size(casos,1)
    [nom, D, th, s, col, nota] = casos{i,:};
    ax = nexttile(t); hold(ax, 'on');
    e = zeros(1, N+1); e(1) = A0.H(D);
    for k = 1:N, e(k+1) = MS26_E13_mapa(e(k), D, th, s, p); end
    if i == 6, e = zeros(1, 81); e(1) = A0.H(D); for k = 1:80, e(k+1) = MS26_E13_mapa(e(k), D, th, s, p); end, nn = 0:80; else, nn = n; end
    yline(ax, th, '--', 'Color', S.tenue, 'LineWidth', 1);
    yline(ax, A0.H(D), ':', 'Color', S.tenue, 'LineWidth', 1);
    plot(ax, nn, e, '-o', 'Color', col, 'MarkerFaceColor', col, 'MarkerEdgeColor', 'w', 'MarkerSize', 4.5, 'LineWidth', 1.6);
    if i == 3
        e2 = zeros(1, N+1); e2(1) = p.c + 1;
        for k = 1:N, e2(k+1) = MS26_E13_mapa(e2(k), D, th, s, p); end
        plot(ax, n, e2, '-s', 'Color', S.azul, 'MarkerFaceColor', S.azul, 'MarkerEdgeColor','w', 'MarkerSize', 4.5);
        text(ax, 20, 31.5, 'inicio optimista', 'Color', S.azul, 'FontSize', 9.5, 'FontWeight','bold');
        text(ax, 20, 46.3, 'inicio pesimista', 'Color', S.violeta, 'FontSize', 9.5, 'FontWeight','bold');
    end
    lo = min([e th A0.H(D)]); hi = max([e th A0.H(D)]); if i == 3, lo = min(lo, p.c); end
    ylim(ax, [lo - 0.08*(hi-lo) - 0.3, hi + 0.18*(hi-lo) + 0.3]); xlim(ax, nn([1 end]));
    text(ax, nn(end), th, ' \theta', 'Color', S.tenue, 'FontSize', 9, 'VerticalAlignment','bottom', 'HorizontalAlignment','right');
    title(ax, sprintf('%d · %s', i, nom), 'FontWeight','bold', 'Color', S.tinta);
    subtitle(ax, sprintf('D = %.1f h, \\theta = %.2f %%, s = %g · %s', D, th, s, nota), 'Color', S.tenue, 'FontSize', 9);
    xlabel(ax, 'ronda n'); ylabel(ax, 'WER (%)');
end
title(t, {'A5 · Galería de regímenes del lazo de autoentrenamiento', '\rm punteado: H(D), modelo sin autoentrenamiento · discontinua: umbral \theta'}, 'FontWeight','bold', 'Color', S.tinta);
exportgraphics(f, fullfile(carpeta, 'figuras', 'MS26_E13_A5_galeria.png'), 'Resolution', 300);
fprintf('A5 · frenado crítico con D = %.3f h (fold en %.3f h)\n', Dup*1.0005, Dup);
