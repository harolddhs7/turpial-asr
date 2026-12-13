%% MS26_E13_Atlas_nosuave.m · Láminas A2 y A4 · lo no suave (P-PRO-09 y P-PRO-10)
% La no suavidad es la compuerta de confianza: con s = 0 las pseudoetiquetas se usan solo
% si el WER del maestro es menor que theta (regla on/off). El mapa queda discontinuo en e = theta:
%   e < theta:  F(e) = c + m e + a (D+Ue)^-alfa      (rama abierta, pendiente m = kappa Ue/(D+Ue))
%   e >= theta: F(e) = H(D) = c + a D^-alfa          (rama cerrada, constante)
% Al ser un mapa, se evalúa exacto en cada ronda: no hay paso de integración que pueda
% saltarse el borde, y la igualdad e = theta se asigna a la rama cerrada.
carpeta = fileparts(mfilename('fullpath')); addpath(carpeta);
S = MS26_E13_estilo(); p = MS26_E13_parametros(); A = MS26_E13_analitica(0, p);

%% A2 · codim 1 no suave: barrido del umbral theta
f = MS26_E13_figura(26, 11);
t = tiledlayout(f, 1, 2, 'TileSpacing','compact','Padding','compact');

% (a) D = 10 h: dos colisiones con el borde y histéresis entre ellas
D = 10; tv = linspace(28, 50, 500); Ntr = 300; Nk = 40;
Xf = nan(Nk, numel(tv)); Xb = Xf; e = A.H(D);
for j = 1:numel(tv)
    for n = 1:Ntr, e = MS26_E13_mapa(e, D, tv(j), 0, p); end
    for n = 1:Nk,  e = MS26_E13_mapa(e, D, tv(j), 0, p); Xf(n,j) = e; end
end
for j = numel(tv):-1:1
    for n = 1:Ntr, e = MS26_E13_mapa(e, D, tv(j), 0, p); end
    for n = 1:Nk,  e = MS26_E13_mapa(e, D, tv(j), 0, p); Xb(n,j) = e; end
end
ax = nexttile(t); hold(ax, 'on');
plot(ax, tv, Xf(end,:), '-', 'Color', S.tinta, 'LineWidth', 2.4);
plot(ax, tv, Xb(end,:), '--', 'Color', S.naranja, 'LineWidth', 2.0);
xline(ax, A.eL(D), '-', 'Color', S.violeta, 'LineWidth', 1.2);
xline(ax, A.H(D),  '-', 'Color', S.violeta, 'LineWidth', 1.2);
text(ax, A.eL(D), 47, sprintf(' \\theta = e_L^* = %.1f %%', A.eL(D)), 'Color', S.violeta, 'FontSize', 10, 'FontWeight','bold');
text(ax, A.H(D), 47, sprintf(' \\theta = H = %.1f %%', A.H(D)), 'Color', S.violeta, 'FontSize', 10, 'FontWeight','bold');
plot(ax, tv, tv, ':', 'Color', S.tenue, 'LineWidth', 1);
text(ax, 29, 30.4, 'e = \theta (borde)', 'Color', S.tenue, 'FontSize', 9);
set(ax, 'XLim', [28 50], 'YLim', [28 50]);
xlabel(ax, '\theta · umbral de la compuerta (% WER)'); ylabel(ax, 'WER al que llega el lazo (%)');
title(ax, '(a) D = 10 h · colisión con el borde e histéresis', 'FontWeight','normal', 'Color', S.tinta);
legend(ax, {'Ida (\theta crece)', 'Vuelta (\theta decrece)'}, 'Location','southeast','Box','off');
text(ax, 36, 39.5, {'Biestable: el lazo', 'se queda donde estaba'}, 'Color', S.violeta, 'FontSize', 9.5);

% (b) D = 60 h: adición de período entre H y e_L*
D = 60; tv = linspace(23.5, 26.8, 900); Nk = 30; X = nan(Nk, numel(tv));
for j = 1:numel(tv)
    e = A.H(D);
    for n = 1:200, e = MS26_E13_mapa(e, D, tv(j), 0, p); end
    for n = 1:Nk,  e = MS26_E13_mapa(e, D, tv(j), 0, p); X(n,j) = e; end
end
ax = nexttile(t); hold(ax, 'on');
plot(ax, repmat(tv, Nk, 1), X, '.', 'Color', S.tinta, 'MarkerSize', 4);
xline(ax, A.H(D), '-', 'Color', S.violeta, 'LineWidth', 1.2);
xline(ax, A.eL(D), '-', 'Color', S.violeta, 'LineWidth', 1.2);
for k = 1:5
    xline(ax, A.thk(D, k), '--', 'Color', S.ciclos(min(k,7),:), 'LineWidth', 1);
end
yl = [23.6 26.6];
per = [A.H(D) arrayfun(@(k) A.thk(D,k), 1:4)];
for k = 1:2
    text(ax, mean(per(k:k+1)), yl(2) - 0.12, sprintf('%d', k+1), 'HorizontalAlignment','center', ...
        'FontWeight','bold', 'Color', S.ciclos(4,:)*0.6, 'FontSize', 12);
end
text(ax, per(3), yl(2) - 0.30, '4, 5, 6…  ', 'HorizontalAlignment','right', 'FontWeight','bold', 'Color', S.ciclos(4,:)*0.6, 'FontSize', 10);
text(ax, A.H(D) - 0.05, yl(2) - 0.12, 'período \rightarrow', 'HorizontalAlignment','right', 'FontSize', 9.5, 'Color', S.tenue);
text(ax, A.H(D), yl(1) + 0.15, sprintf(' H = %.2f', A.H(D)), 'Color', S.violeta, 'FontSize', 9.5);
text(ax, A.eL(D), yl(1) + 0.15, sprintf('e_L^* = %.2f ', A.eL(D)), 'Color', S.violeta, 'FontSize', 9.5, 'HorizontalAlignment','right');
set(ax, 'XLim', tv([1 end]), 'YLim', yl);
xlabel(ax, '\theta · umbral de la compuerta (% WER)'); ylabel(ax, 'WER en cada ronda (%)');
title(ax, '(b) D = 60 h · adición de período (ciclos abrir-contaminar-cerrar)', 'FontWeight','normal', 'Color', S.tinta);
title(t, 'A2 · Codim 1 no suave · el umbral de la compuerta \theta', 'FontWeight','bold', 'Color', S.tinta);
exportgraphics(f, fullfile(carpeta, 'figuras', 'MS26_E13_A2_nosuave_codim1.png'), 'Resolution', 300);

%% A4 · codim 2 no suave
tic
Dv = logspace(log10(p.rangoD(1)), log10(p.rangoD(2)), 300); tv = linspace(p.rangoTheta(1), p.rangoTheta(2), 300);
[DD, TT] = meshgrid(Dv, tv);
R = MS26_E13_regimen(DD, TT, 0, p, 400, 48, 1e-9);
% zoom a la banda de ciclos
Dz = logspace(log10(20), log10(120), 300); tz = linspace(21, 31.5, 300);
[DZ, TZ] = meshgrid(Dz, tz);
RZ = MS26_E13_regimen(DZ, TZ, 0, p, 400, 48, 1e-9);
% plano (theta, s) con D = 60 h
Dfix = 60; tq = linspace(23.6, 26.8, 260); sq = linspace(0, 0.6, 160);
RQ = zeros(numel(sq), numel(tq));
for i = 1:numel(sq)
    RQ(i,:) = MS26_E13_regimen(Dfix*ones(size(tq)), tq, sq(i), p, 15000, 48, 1e-7);   % 15000: ver prueba P3
end
% curva analítica de flip (F' = -1) cortada en D = 60 h
sF = linspace(0.02, 0.6, 59); thF = nan(2, numel(sF));
for i = 1:numel(sF)
    Ai = MS26_E13_analitica(sF(i), p); r = [];
    for c = 1:numel(Ai.flip)
        d = Ai.flip(c).D - Dfix; k = find(d(1:end-1).*d(2:end) < 0);
        for kk = k, w = d(kk)/(d(kk)-d(kk+1)); r(end+1) = Ai.flip(c).theta(kk) + w*(Ai.flip(c).theta(kk+1)-Ai.flip(c).theta(kk)); end %#ok<SAGROW>
    end
    r = sort(r); if numel(r) >= 2, thF(:,i) = r([1 end]); elseif numel(r) == 1, thF(1,i) = r; end
end
fprintf('A4 · malla 300x300 + zoom + plano (theta, s): %.1f s\n', toc);

f = MS26_E13_figura(30, 17);
t = tiledlayout(f, 2, 2, 'TileSpacing','compact','Padding','compact');
ax = nexttile(t, 1, [2 1]); hold(ax, 'on');
image(ax, log10(Dv), tv, ind2rgb(R, S.mapa)); axis(ax, 'xy');
plot(ax, log10(Dv), A.H(Dv), '-', 'Color', 'w', 'LineWidth', 2.2);
plot(ax, log10(Dv), A.eL(Dv), '-', 'Color', S.tinta, 'LineWidth', 1.8);
plot(ax, log10(A.Dx), A.thx, 'kd', 'MarkerSize', 10, 'MarkerFaceColor', 'w', 'LineWidth', 1.5);
text(ax, log10(A.Dx) + 0.03, A.thx + 1.4, sprintf('encuentro de bordes\nD_x = %.1f h, \\theta_x = %.1f %%', A.Dx, A.thx), 'FontSize', 9.5, 'Color', S.tinta, 'FontWeight','bold');
text(ax, log10(4), 22.5, 'ESTANCAMIENTO', 'Color', S.tinta, 'FontWeight','bold', 'FontSize', 10);
text(ax, log10(40), 45, 'CONTAMINACIÓN', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
text(ax, log10(14), 47.5, 'DESPEGUE ÚTIL', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
text(ax, log10(3.3), 39, 'BIESTABLE', 'Color', 'w', 'FontWeight','bold', 'FontSize', 10);
text(ax, log10(3.2), 49, 'blanco: \theta = H(D)   negro: \theta = e_L^*(D)', 'Color', 'w', 'FontSize', 9);
set(ax, 'XLim', log10(p.rangoD), 'YLim', p.rangoTheta, 'XTick', log10([3 5 10 20 50 100]), 'XTickLabel', {'3','5','10','20','50','100'}, 'Layer','top');
xlabel(ax, 'D · horas transcritas (escala log)'); ylabel(ax, '\theta · umbral de la compuerta (% WER)');
title(ax, '(a) Plano (D, \theta) con compuerta dura, s = 0', 'FontWeight','normal', 'Color', S.tinta);

ax = nexttile(t, 2); hold(ax, 'on');
image(ax, log10(Dz), tz, ind2rgb(RZ, S.mapa)); axis(ax, 'xy');
plot(ax, log10(Dz), A.H(Dz), '-', 'Color', 'w', 'LineWidth', 1.8);
plot(ax, log10(Dz), A.eL(Dz), '-', 'Color', S.tinta, 'LineWidth', 1.5);
for k = 1:4, plot(ax, log10(Dz), A.thk(Dz, k), '--', 'Color', S.tinta, 'LineWidth', 0.8); end
plot(ax, log10(A.Dx), A.thx, 'kd', 'MarkerSize', 8, 'MarkerFaceColor', 'w', 'LineWidth', 1.3);
set(ax, 'XLim', log10([20 120]), 'YLim', [21 31.5], 'XTick', log10([20 30 50 80 120]), 'XTickLabel', {'20','30','50','80','120'}, 'Layer','top');
xlabel(ax, 'D (h)'); ylabel(ax, '\theta (% WER)');
title(ax, '(b) Zoom: lengüetas de período 2, 3, 4… (líneas: \theta_k analíticas)', 'FontWeight','normal', 'Color', S.tinta);

ax = nexttile(t, 4); hold(ax, 'on');
image(ax, tq, sq, ind2rgb(RQ, S.mapa)); axis(ax, 'xy');
plot(ax, thF(1,:), sF, 'w-', 'LineWidth', 1.8); plot(ax, thF(2,:), sF, 'w-', 'LineWidth', 1.8);
set(ax, 'XLim', tq([1 end]), 'YLim', sq([1 end]), 'Layer','top');
xlabel(ax, '\theta (% WER)'); ylabel(ax, 's · ancho de la compuerta (pp)');
title(ax, '(c) D = 60 h · plano (\theta, s) · blanco: flip analítico F'' = -1', 'FontWeight','normal', 'Color', S.tinta);

colormap(ax, S.mapa);
cb = colorbar(ax); cb.Layout.Tile = 'east'; clim(ax, [0.5 12.5]);
cb.Ticks = 1:12; cb.TickLabels = S.etiquetas;
title(t, 'A4 · Codim 2 no suave · la compuerta dura organiza el plano', 'FontWeight','bold', 'Color', S.tinta);
exportgraphics(f, fullfile(carpeta, 'figuras', 'MS26_E13_A4_nosuave_codim2.png'), 'Resolution', 300);
save(fullfile(carpeta, 'datos', 'MS26_E13_A4_nosuave.mat'), 'Dv', 'tv', 'R', 'Dz', 'tz', 'RZ', 'tq', 'sq', 'RQ', 'sF', 'thF', 'p');

fprintf('A2 · D = 10 h: bordes analíticos theta = %.2f y %.2f %%\n', A.eL(10), A.H(10));
fprintf('A2 · D = 60 h: H = %.3f, e_L* = %.3f, theta_k = %s\n', A.H(60), A.eL(60), mat2str(arrayfun(@(k) A.thk(60,k), 1:4), 5));
fprintf('A4 · períodos encontrados en el zoom: %s\n', mat2str(unique(RZ(RZ>=5))' - 3));
fprintf('A4 · s máximo con flip en D = 60 h: %.2f pp\n', max(sF(any(~isnan(thF),1))));
