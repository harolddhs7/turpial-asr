%% MS26_E13_Atlas_codim2.m · Lámina A3 · codim 2 suave (P-PRO-08)
% Plano (D, theta) coloreado por régimen con la compuerta suave. Se superponen las curvas de
% fold obtenidas de las condiciones analíticas F(e*) = e* y F'(e*) = 1 (MS26_E13_analitica)
% y se marca la cúspide, donde las dos ramas de fold se unen y la histéresis desaparece.
% Panel (b): con s = 0,25 la cúspide se acerca al encuentro de bordes de la compuerta dura (A4).
carpeta = fileparts(mfilename('fullpath')); addpath(carpeta);
S = MS26_E13_estilo(); p = MS26_E13_parametros(); A0 = MS26_E13_analitica(0, p);

Dv = logspace(log10(p.rangoD(1)), log10(p.rangoD(2)), 220);
tv = linspace(p.rangoTheta(1), p.rangoTheta(2), 220);
[DD, TT] = meshgrid(Dv, tv);

% Prueba de tiempo con 50 x 50 antes de la malla final, como pide el protocolo
i50 = round(linspace(1, numel(Dv), 50));
tic; MS26_E13_regimen(DD(i50,i50), TT(i50,i50), p.s, p, 1500, 48, 1e-7); t50 = toc;
fprintf('A3 · malla 50x50: %.1f s\n', t50);

sv = [p.s 0.25]; R = cell(1,2); A = cell(1,2); cusp = nan(2,3);
tic
for i = 1:2
    R{i} = MS26_E13_regimen(DD, TT, sv(i), p, 1500, 48, 1e-7);
    A{i} = MS26_E13_analitica(sv(i), p);
    best = -inf;
    for c = 1:numel(A{i}.fold)
        C = A{i}.fold(c); v = C.D >= p.rangoD(1) & C.theta <= p.rangoTheta(2);
        [m, k] = max(C.D .* v);                         % punta de la cuña de biestabilidad
        if m > best, best = m; cusp(i,:) = [C.D(k) C.theta(k) C.e(k)]; end
    end
end
fprintf('A3 · dos mallas 220x220: %.1f s\n', toc);

f = MS26_E13_figura(30, 14);
t = tiledlayout(f, 1, 2, 'TileSpacing','compact','Padding','compact');
tit = {sprintf('(a) Compuerta suave, s = %g pp (nominal)', sv(1)), sprintf('(b) Compuerta casi dura, s = %g pp', sv(2))};
for i = 1:2
    ax = nexttile(t); hold(ax, 'on');
    image(ax, log10(Dv), tv, ind2rgb(R{i}, S.mapa)); axis(ax, 'xy');
    for c = 1:numel(A{i}.fold)
        C = A{i}.fold(c); plot(ax, log10(C.D), C.theta, '-', 'Color', 'w', 'LineWidth', 2.2);
    end
    plot(ax, log10(Dv), A0.H(Dv), ':', 'Color', S.tinta, 'LineWidth', 1.1);
    plot(ax, log10(Dv), A0.eL(Dv), ':', 'Color', S.tinta, 'LineWidth', 1.1);
    plot(ax, log10(cusp(i,1)), cusp(i,2), 'p', 'MarkerSize', 16, 'MarkerFaceColor', [1 0.85 0.2], 'MarkerEdgeColor', S.tinta, 'LineWidth', 1.2);
    text(ax, log10(cusp(i,1)) + 0.04, cusp(i,2) + 1.6, sprintf('cúspide\nD = %.1f h, \\theta = %.1f %%', cusp(i,1), cusp(i,2)), ...
        'FontSize', 10, 'FontWeight','bold', 'Color', S.tinta, 'BackgroundColor', [1 1 1 0.75], 'Margin', 1);
    plot(ax, log10(A0.Dx), A0.thx, 'kd', 'MarkerSize', 8, 'MarkerFaceColor', 'w', 'LineWidth', 1.2);
    text(ax, log10(3.3), 43.5, 'BIESTABLE', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
    text(ax, log10(14), 47.5, 'DESPEGUE ÚTIL', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
    text(ax, log10(42), 44, 'CONTAMINACIÓN', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
    text(ax, log10(4), 22.5, 'ESTANCAMIENTO', 'Color', S.tinta, 'FontWeight','bold', 'FontSize', 10);
    set(ax, 'XLim', log10(p.rangoD), 'YLim', p.rangoTheta, 'XTick', log10([3 5 10 20 50 100]), ...
        'XTickLabel', {'3','5','10','20','50','100'}, 'Layer','top');
    xlabel(ax, 'D · horas transcritas (escala log)'); ylabel(ax, '\theta · umbral de la compuerta (% WER)');
    title(ax, tit{i}, 'FontWeight','normal', 'Color', S.tinta);
end
colormap(ax, S.mapa); cb = colorbar(ax); cb.Layout.Tile = 'east'; clim(ax, [0.5 12.5]);
cb.Ticks = 1:12; cb.TickLabels = S.etiquetas;
title(t, {'A3 · Codim 2 suave · cuña de biestabilidad y cúspide', ...
    '\rm blanco: fold analítico (F = e, F'' = 1) · punteado: bordes de la compuerta dura · rombo: encuentro de bordes'}, ...
    'FontWeight','bold', 'Color', S.tinta);
exportgraphics(f, fullfile(carpeta, 'figuras', 'MS26_E13_A3_codim2.png'), 'Resolution', 300);
save(fullfile(carpeta, 'datos', 'MS26_E13_A3_codim2.mat'), 'Dv', 'tv', 'R', 'sv', 'cusp', 'p');
fprintf('A3 · cúspide s = %g: D = %.2f h, theta = %.2f %%, e = %.2f %%\n', sv(1), cusp(1,:));
fprintf('A3 · cúspide s = %g: D = %.2f h, theta = %.2f %% (encuentro de bordes: %.2f h, %.2f %%)\n', sv(2), cusp(2,1:2), A0.Dx, A0.thx);
