%% MS26_E13_verificacion.m · Sección 5 del Reporte V0 (P-PRO-11)
% Compara las curvas analíticas con las fronteras numéricas, revisa la multiestabilidad con
% 20 condiciones iniciales y aplica las cuatro pruebas contra artefactos numéricos de la guía.
% Cada prueba imprime PASA o FALLA con el número que la sostiene. Requiere haber corrido
% MS26_E13_Atlas_codim1.m (usa datos/MS26_E13_A1_codim1.mat).
carpeta = fileparts(mfilename('fullpath')); addpath(carpeta);
p = MS26_E13_parametros(); A0 = MS26_E13_analitica(0, p);
global MS26_LOG; MS26_LOG = strings(0,1);
say = @(varargin) registrar(sprintf(varargin{:}));

say('VERIFICACIÓN DEL ATLAS V0 · MS26_E13 · %s\n\n', char(datetime('now', 'Format', 'yyyy-MM-dd HH:mm')));

%% V0 · Calibración contra los datos de Shi et al. (2021), tabla 7, náhuatl
Dd = [10 20 50 120]; Wd = [43.3 33.3 24.9 21.7];
rmse = sqrt(mean((A0.H(Dd) - Wd).^2));
say('V0  %s  ley de potencia frente a Shi et al.: RMSE = %.3f pp (criterio < 0,5 pp)\n', pf(rmse < 0.5), rmse);
red = 1 - A0.eL(10)/A0.H(10);
say('V0  %s  kappa = %.4f reproduce la reducción de Bartelds et al.: %.1f %% (objetivo 20,5 %%)\n', pf(abs(red - 0.205) < 1e-6), p.kappa, 100*red);

%% V1 · Fold analítico frente al salto numérico (lámina A1)
L = load(fullfile(carpeta, 'datos', 'MS26_E13_A1_codim1.mat'));
[~, jf] = max(abs(diff(L.Xf(end,:)))); [~, jb] = max(abs(diff(L.Xb(end,:))));
paso = L.Dv(jf+1)/L.Dv(jf) - 1;
nida = sqrt(L.Dv(jf)*L.Dv(jf+1)); nvue = sqrt(L.Dv(jb)*L.Dv(jb+1));
e1 = abs(nida/max(L.Dfold) - 1); e2 = abs(nvue/min(L.Dfold) - 1);
say('V1  %s  fold superior: analítico %.3f h, salto de ida %.3f h (error %.2f %%, malla %.2f %%)\n', pf(e1 < paso), max(L.Dfold), nida, 100*e1, 100*paso);
say('V1  %s  fold inferior: analítico %.3f h, salto de vuelta %.3f h (error %.2f %%)\n', pf(e2 < paso), min(L.Dfold), nvue, 100*e2);

%% V2 · Plano no suave: régimen predicho por fórmulas cerradas frente al simulado (lámina A4)
Dv = logspace(log10(p.rangoD(1)), log10(p.rangoD(2)), 160); tv = linspace(p.rangoTheta(1), p.rangoTheta(2), 160);
[DD, TT] = meshgrid(Dv, tv);
Rnum = MS26_E13_regimen(DD, TT, 0, p, 400, 48, 1e-9);
Rpre = predicho(DD, TT, A0);
acuerdo = mean(Rnum(:) == Rpre(:));
say('V2  %s  compuerta dura: %.2f %% de la malla 160x160 coincide con las fórmulas cerradas (H, e_L*, theta_k)\n', pf(acuerdo > 0.99), 100*acuerdo);

%% V3 · Curva analítica de flip frente al inicio numérico del período 2 (lámina A4c)
s = 0.2; Ai = MS26_E13_analitica(s, p); thF = [];
for c = 1:numel(Ai.flip)
    d = Ai.flip(c).D - 60; k = find(d(1:end-1).*d(2:end) < 0);
    for kk = k, w = d(kk)/(d(kk)-d(kk+1)); thF(end+1) = Ai.flip(c).theta(kk) + w*(Ai.flip(c).theta(kk+1)-Ai.flip(c).theta(kk)); end %#ok<SAGROW>
end
tq = linspace(23.8, 25.5, 1701);
Rq = MS26_E13_regimen(60*ones(size(tq)), tq, s, p, 4000, 48, 1e-8);
iq = find(Rq ~= 1 & Rq ~= 3 & Rq ~= 2, 1);
dflip = abs(tq(iq) - min(thF));
say('V3  %s  s = 0,2 pp, D = 60 h: flip analítico theta = %.4f %%, primer período 2 numérico theta = %.4f %% (diferencia %.4f pp)\n', pf(dflip < 0.01), min(thF), tq(iq), dflip);

%% V4 · Multiestabilidad con 20 condiciones iniciales
pts = [10 40 0; 10 45 0; 60 40 0; p.D p.theta p.s];
nom = {'biestable (10 h, 40 %)', 'despegue (10 h, 45 %)', 'contaminación (60 h, 40 %)', 'nominal (10 h, 37 %, s = 1)'};
esperado = [2 1 1 2];
for i = 1:size(pts,1)
    e = linspace(p.c + 0.5, 95, 20);
    for n = 1:3000, e = MS26_E13_mapa(e, pts(i,1), pts(i,2), pts(i,3), p); end
    na = numel(uniquetol(e, 1e-6, 'DataScale', 1));
    say('V4  %s  %s: %d atractor(es) desde 20 condiciones iniciales (esperado %d)\n', pf(na == esperado(i)), nom{i}, na, esperado(i));
end

%% P1 · Paso y tolerancia a la mitad (en un mapa no hay paso de integración: se endurece la tolerancia
%       del detector de período y se duplican las iteraciones)
Dv = logspace(log10(p.rangoD(1)), log10(p.rangoD(2)), 120); tv = linspace(p.rangoTheta(1), p.rangoTheta(2), 120);
[DD, TT] = meshgrid(Dv, tv);
Ra = MS26_E13_regimen(DD, TT, p.s, p, 1500, 48, 1e-7);
Rb = MS26_E13_regimen(DD, TT, p.s, p, 3000, 96, 1e-10);
ac = mean(Ra(:) == Rb(:));
say('P1  %s  s = 1: %.2f %% de la malla igual con tolerancia 1e-7 frente a 1e-10 y el doble de iteraciones\n', pf(ac > 0.99), 100*ac);

%% P2 · No suavidad: el borde se evalúa exacto; se mueve theta en 1e-9 para ver si algo depende del empate
Rc = MS26_E13_regimen(DD, TT, 0, p, 400, 48, 1e-9);
Rd = MS26_E13_regimen(DD, TT + 1e-9, 0, p, 400, 48, 1e-9);
ac = mean(Rc(:) == Rd(:));
say('P2  %s  s = 0: %.2f %% de la malla igual al mover el borde 1e-9 pp (sin dependencia del empate e = theta)\n', pf(ac > 0.995), 100*ac);

%% P3 · Transitorio más largo: ¿la mancha aperiódica de la lámina A4c es caos o transitorio?
% Hallazgo de la primera corrida: con 1500 iteraciones la mancha tenía 396 píxeles y con 15000 quedó
% en 197 (la mitad era transitorio largo). Desde entonces la lámina A4c usa 15000 iteraciones y aquí
% se comprueba que 15000 ya es suficiente frente a 40000.
tq = linspace(23.6, 26.8, 260); sq = linspace(0, 0.6, 160); sq = sq(sq <= 0.16);
n12a = 0; n12b = 0; n12c = 0;
for i = 1:numel(sq)
    n12c = n12c + nnz(MS26_E13_regimen(60*ones(size(tq)), tq, sq(i), p, 1500,  48, 1e-7) == 12);
    n12a = n12a + nnz(MS26_E13_regimen(60*ones(size(tq)), tq, sq(i), p, 15000, 48, 1e-7) == 12);
    n12b = n12b + nnz(MS26_E13_regimen(60*ones(size(tq)), tq, sq(i), p, 40000, 48, 1e-7) == 12);
end
% exponente de Lyapunov en el centro de la mancha
[lam, thl, sl] = lyap_mancha(p);
say('P3  ---   píxeles aperiódicos en (theta, s) con 1500 iteraciones: %d (transitorio largo detectado)\n', n12c);
say('P3  %s  píxeles aperiódicos con 15000 iteraciones: %d · con 40000: %d (la lámina A4c usa 15000)\n', pf(n12b > 0 && abs(n12b - n12a) <= 0.05*n12a + 3), n12a, n12b);
say('P3  ---   lambda_max en theta = %.3f %%, s = %.3f pp: %.4f (20000 rondas). %s\n', thl, sl, lam, ...
    ternario(lam > 0.01, 'Caos: la mancha es real.', 'No es caos: es cuasiperiodicidad o período largo.'));

%% P4 · Dominio físico: el WER debe quedar entre el piso c y 100 %
emin = inf; emax = -inf;
for s = [0 0.25 1]
    [~, E1, E2] = MS26_E13_regimen(DD, TT, s, p, 400, 8, 1e-6);
    emin = min([emin; E1(:); E2(:)]); emax = max([emax; E1(:); E2(:)]);
end
say('P4  %s  todos los WER simulados en [%.2f, %.2f] %%, dentro de [c = %.2f, 100] %%; H(3 h) = %.1f %%\n', pf(emin >= p.c && emax <= 100), emin, emax, p.c, A0.H(3));
writelines(MS26_LOG, fullfile(carpeta, 'datos', 'MS26_E13_verificacion.txt'));
fprintf('\nInforme guardado en datos/MS26_E13_verificacion.txt\n');

%% Funciones locales
function registrar(txt)
global MS26_LOG
fprintf('%s', txt); MS26_LOG(end+1) = strip(string(txt), 'right', newline);
end

function s = pf(ok)
if ok, s = 'PASA '; else, s = 'FALLA'; end
end

function s = ternario(c, a, b)
if c, s = a; else, s = b; end
end

function R = predicho(D, th, A)
% Régimen de la compuerta dura con fórmulas cerradas (ver MS26_E13_analitica).
H = A.H(D); eL = A.eL(D); m = A.m(D);
R = zeros(size(D));
R(th <= H & eL <  th) = 4;
R(th <= H & eL >= th) = 1;
abre = th > H;
R(abre & eL < th & eL <  H - 0.05) = 2;
R(abre & eL < th & eL >= H - 0.05) = 3;
cic = abre & eL >= th;
k = ceil(log((eL - th)./(eL - H)) ./ log(m));
per = k + 1; per(per > 8) = 9;
R(cic) = per(cic) + 3;
end

function [lam, th, s] = lyap_mancha(p)
% Busca el píxel aperiódico más interno de la lámina A4c y calcula lambda_max con 20000 rondas.
tq = linspace(25.6, 26.4, 161); sq = linspace(0.01, 0.15, 57);
best = -inf; th = NaN; s = NaN;
for i = 1:numel(sq)
    for j = 1:numel(tq)
        e = p.c + p.a*60^(-p.alfa);
        for n = 1:3000, e = MS26_E13_mapa(e, 60, tq(j), sq(i), p); end
        acc = 0;
        for n = 1:3000, [e, dF] = MS26_E13_mapa(e, 60, tq(j), sq(i), p); acc = acc + log(max(abs(dF), 1e-300)); end
        if acc/3000 > best, best = acc/3000; th = tq(j); s = sq(i); end
    end
end
e = p.c + p.a*60^(-p.alfa);
for n = 1:5000, e = MS26_E13_mapa(e, 60, th, s, p); end
acc = 0;
for n = 1:20000, [e, dF] = MS26_E13_mapa(e, 60, th, s, p); acc = acc + log(max(abs(dF), 1e-300)); end
lam = acc/20000;
end
