function [R, E1, E2, Q1] = MS26_E13_regimen(D, theta, s, p, Ntr, Nk, tol)
%MS26_E13_REGIMEN  Clasifica el régimen a largo plazo en una malla (vectorizado).
%   Se itera desde dos condiciones iniciales:
%     pesimista: e0 = H(D), el modelo entrenado solo con las D horas transcritas;
%     optimista: e0 = c + 1, un modelo transferido de una lengua cercana muy bueno.
%   Códigos de R:
%     1 estancamiento (compuerta cerrada)       2 despegue útil (abierta, e* < H)
%     3 contaminación (abierta, e* >= H)        4 biestabilidad o multiestabilidad
%     5..11 ciclo de período 2..8               12 aperiódico (no se ordenó con Nk)
if nargin < 5, Ntr = 1000; end
if nargin < 6, Nk  = 48;   end
if nargin < 7, tol = 1e-6; end

H  = p.c + p.a * D.^(-p.alfa);
[q1, E1, g1] = iterar(H,              D, theta, s, p, Ntr, Nk, tol);
[q2, E2]     = iterar(p.c + 1 + 0*D,  D, theta, s, p, Ntr, Nk, tol);
Q1 = q1;

R = 12 * ones(size(D));
fijo = q1 == 1 & q2 == 1;
R(fijo & g1 < 0.5)               = 1;
R(fijo & g1 >= 0.5 & E1 <  H - 0.05) = 2;
R(fijo & g1 >= 0.5 & E1 >= H - 0.05) = 3;
R(fijo & abs(E1 - E2) > 0.5)     = 4;
ciclo = q1 >= 2 & q1 <= 8;
R(ciclo) = q1(ciclo) + 3;
R((q1 == 1 & q2 > 1) | (q1 > 1 & q2 == 1)) = 4;
end

function [q, Em, g] = iterar(e, D, theta, s, p, Ntr, Nk, tol)
for n = 1:Ntr, e = MS26_E13_mapa(e, D, theta, s, p); end
h = zeros([size(e) Nk]);
for n = 1:Nk, e = MS26_E13_mapa(e, D, theta, s, p); h(:,:,n) = e; end
q = 9 * ones(size(e));
for k = 8:-1:1                         % de mayor a menor: queda el período mínimo
    ok = max(abs(h(:,:,1+k:end) - h(:,:,1:end-k)), [], 3) < tol;
    q(ok) = k;
end
Em = mean(h, 3);
[~, ~, g] = MS26_E13_mapa(Em, D, theta, s, p);
end
