%% MS26_E13_Atlas_codim1.m · Lámina A1 · codim 1 suave (P-PRO-07)
% Diagrama del WER al que llega el lazo de autoentrenamiento frente a las horas transcritas D,
% con barrido hacia adelante y hacia atrás (continuando desde el último estado), umbrales
% analíticos de fold superpuestos y exponente de Lyapunov en un panel inferior.
% Fijos: theta = 37 %, s = 1 pp, U = 100 h, phi = 0,6, kappa = 0,37.
carpeta = fileparts(mfilename('fullpath')); addpath(carpeta);
S = MS26_E13_estilo(); p = MS26_E13_parametros();
theta = p.theta; s = p.s;
Dv  = logspace(log10(p.rangoD(1)), log10(p.rangoD(2)), 600);
Ntr = 1000; Nk = 60;

% Barrido hacia adelante (empieza en el modelo entrenado solo con D horas)
Xf = nan(Nk, numel(Dv)); Lf = nan(1, numel(Dv)); e = p.c + p.a*Dv(1)^(-p.alfa);
for j = 1:numel(Dv)
    for n = 1:Ntr, e = MS26_E13_mapa(e, Dv(j), theta, s, p); end
    acc = 0;
    for n = 1:Nk, [e, dF] = MS26_E13_mapa(e, Dv(j), theta, s, p); Xf(n,j) = e; acc = acc + log(max(abs(dF),1e-12)); end
    Lf(j) = acc/Nk;
end
% Barrido hacia atrás (continúa desde el último estado)
Xb = nan(Nk, numel(Dv)); Lb = nan(1, numel(Dv));
for j = numel(Dv):-1:1
    for n = 1:Ntr, e = MS26_E13_mapa(e, Dv(j), theta, s, p); end
    acc = 0;
    for n = 1:Nk, [e, dF] = MS26_E13_mapa(e, Dv(j), theta, s, p); Xb(n,j) = e; acc = acc + log(max(abs(dF),1e-12)); end
    Lb(j) = acc/Nk;
end

% Umbrales analíticos: puntos de la curva F' = 1 que cortan theta = 35
A = MS26_E13_analitica(s, p); Dfold = []; efold = [];
for i = 1:numel(A.fold)
    C = A.fold(i); d = C.theta - theta; k = find(d(1:end-1).*d(2:end) < 0);
    for kk = k
        w = d(kk)/(d(kk) - d(kk+1));
        Dfold(end+1) = C.D(kk) + w*(C.D(kk+1) - C.D(kk)); %#ok<SAGROW>
        efold(end+1) = C.e(kk) + w*(C.e(kk+1) - C.e(kk)); %#ok<SAGROW>
    end
end
[Dfold, o] = sort(Dfold); efold = efold(o);
% Saltos numéricos: donde cada barrido cambia de rama
[~, jf] = max(abs(diff(Xf(end,:)))); [~, jb] = max(abs(diff(Xb(end,:))));
Dsalto_ida = sqrt(Dv(jf)*Dv(jf+1)); Dsalto_vuelta = sqrt(Dv(jb)*Dv(jb+1));

f = MS26_E13_figura(24, 15);
t = tiledlayout(f, 3, 1, 'TileSpacing','compact','Padding','compact');
ax1 = nexttile(t, [2 1]); hold(ax1,'on');
H = p.c + p.a*Dv.^(-p.alfa);
plot(ax1, Dv, H, ':', 'Color', S.tenue, 'LineWidth', 1.2);
plot(ax1, Dv, Xf(end,:), '-', 'Color', S.tinta, 'LineWidth', 2.4);
plot(ax1, Dv, Xb(end,:), '--', 'Color', S.naranja, 'LineWidth', 2.0);
alin = {'right','left'};
for i = 1:numel(Dfold)
    xline(ax1, Dfold(i), '-', 'Color', S.violeta, 'LineWidth', 1.2);
    plot(ax1, Dfold(i), efold(i), 'o', 'MarkerSize', 8, 'MarkerFaceColor', S.violeta, 'MarkerEdgeColor','w');
    text(ax1, Dfold(i)*(1 + 0.03*(2*i-3)), 78, sprintf(' fold analítico\n D = %.1f h ', Dfold(i)), ...
        'Color', S.violeta, 'FontSize', 10, 'HorizontalAlignment', alin{min(i,2)}, 'FontWeight','bold');
end
plot(ax1, [p.rangoD(1) 6], [theta theta], ':', 'Color', S.tenue, 'LineWidth', 1);
text(ax1, 3.1, theta + 1.6, sprintf('compuerta \\theta = %g %%', theta), 'Color', S.tenue, 'FontSize', 10);
A0 = MS26_E13_analitica(0, p);
plot(ax1, A0.Dx, A0.thx, 'kd', 'MarkerSize', 8, 'MarkerFaceColor', 'w', 'LineWidth', 1.4);
text(ax1, A0.Dx*1.06, A0.thx + 3.2, sprintf('D_x = %.1f h: desde aquí el lazo\ningenuo empeora frente a H(D)', A0.Dx), ...
    'FontSize', 10, 'Color', S.tinta);
set(ax1, 'XScale','log', 'XLim', p.rangoD, 'YLim', [17 85], 'XTick', [3 5 10 20 50 100], 'XTickLabel', []);
ylabel(ax1, 'WER al que llega el lazo (%)');
legend(ax1, {'Sin autoentrenamiento, H(D)','Ida: de pocas a muchas horas','Vuelta: de muchas a pocas horas'}, ...
    'Location','northeast','Box','off');
title(ax1, 'A1 · Codim 1 suave · ¿cuántas horas transcritas hacen despegar el autoentrenamiento?', 'FontWeight','bold','Color',S.tinta);
text(ax1, 3.2, 24, {'Entre los dos folds hay histéresis: el resultado', 'depende del modelo con que se empieza'}, 'Color', S.violeta, 'FontSize', 10);

ax2 = nexttile(t); hold(ax2,'on');
plot(ax2, Dv, Lf, '-', 'Color', S.tinta); plot(ax2, Dv, Lb, '--', 'Color', S.naranja);
yline(ax2, 0, '-', 'Color', S.tenue, 'LineWidth', 0.8);
for i = 1:numel(Dfold), xline(ax2, Dfold(i), '-', 'Color', S.violeta, 'LineWidth', 1.2); end
set(ax2, 'XScale','log', 'XLim', p.rangoD, 'YLim', [-6 0.5], 'XTick', [3 5 10 20 50 100], 'XTickLabel', {'3','5','10','20','50','100'});
xlabel(ax2, 'D · horas de audio transcritas por personas (escala log)'); ylabel(ax2, '\lambda_{max}');
text(ax2, 14, -4.2, {'\lambda < 0 en todo el rango: no hay caos', '\lambda \rightarrow 0 en los folds: frenado crítico'}, 'FontSize', 10, 'Color', S.tenue);

exportgraphics(f, fullfile(carpeta, 'figuras', 'MS26_E13_A1_codim1.png'), 'Resolution', 300);
save(fullfile(carpeta, 'datos', 'MS26_E13_A1_codim1.mat'), 'Dv', 'Xf', 'Xb', 'Lf', 'Lb', 'Dfold', 'efold', 'theta', 's', 'p');
fprintf('A1 · folds analíticos en D = %s h\n', mat2str(Dfold, 4));
fprintf('A1 · salto numérico ida en D = %.2f h · vuelta en D = %.2f h\n', Dsalto_ida, Dsalto_vuelta);
fprintf('A1 · lambda_max máximo = %.3f\n', max([Lf Lb]));
