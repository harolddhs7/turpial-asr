function [en, dF, g] = MS26_E13_mapa(e, D, theta, s, p)
%MS26_E13_MAPA  Una ronda del lazo de autoentrenamiento y su derivada analítica.
%   [en, dF, g] = MS26_E13_mapa(e, D, theta, s, p) acepta matrices del mismo tamaño
%   (o escalares) en e, D y theta. s es escalar. Con s = 0 la compuerta es un escalón
%   (sistema no suave) y la derivada se toma por tramos.

if s == 0
    g  = double(e < theta);
    gp = zeros(size(g));
else
    g  = 1 ./ (1 + exp((e - theta) / s));
    gp = -g .* (1 - g) / s;
end
De  = D + p.Ue .* g;
rho = p.Ue .* g ./ De;
en  = p.c + p.kappa .* rho .* e + p.a .* De.^(-p.alfa);

% dF/de = dF/de|g + dF/dg * g'(e)
dFdg = p.kappa .* e .* p.Ue .* D ./ De.^2 - p.alfa .* p.a .* p.Ue .* De.^(-p.alfa - 1);
dF   = p.kappa .* rho + dFdg .* gp;
end
