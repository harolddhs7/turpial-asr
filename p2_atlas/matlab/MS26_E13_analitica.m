function A = MS26_E13_analitica(s, p)
%MS26_E13_ANALITICA  Umbrales analíticos (P-PRO-05) del lazo de autoentrenamiento.
%
%   Compuerta dura (s = 0), formas cerradas:
%     A.H(D)   = c + a D^-alfa                     punto fijo con la compuerta cerrada (multiplicador 0)
%     A.eL(D)  = (c + a (D+Ue)^-alfa)/(1 - m(D))    punto fijo con la compuerta abierta
%     A.m(D)   = kappa Ue/(D+Ue)                    su multiplicador, entre 0 y 1
%     A.thk(D,k) = eL - (eL - H) m^k                fronteras de adición de período (k = 1, 2, ...)
%     A.Dx       cruce H = eL: encuentro de las dos colisiones con el borde (punto de codim 2)
%
%   Compuerta suave (s > 0), curvas paramétricas exactas:
%     todo punto (De, g) es un punto fijo con
%       e     = (c + a De^-alfa) / (1 - kappa Ue g / De)
%       D     = De - Ue g
%       theta = e + s ln(g/(1-g))
%     y la curva de fold es la línea de nivel F'(e*) = 1; la de flip, F'(e*) = -1.

A.H   = @(D) p.c + p.a * D.^(-p.alfa);
A.m   = @(D) p.kappa * p.Ue ./ (D + p.Ue);
A.eL  = @(D) (p.c + p.a * (D + p.Ue).^(-p.alfa)) ./ (1 - A.m(D));
A.thk = @(D, k) A.eL(D) - (A.eL(D) - A.H(D)) .* A.m(D).^k;
A.Dc  = @(theta) (p.a ./ (theta - p.c)).^(1/p.alfa);     % H(D) = theta: horas mínimas para abrir la compuerta
A.Dx  = fzero(@(D) A.eL(D) - A.H(D), [5 100]);
A.thx = A.H(A.Dx);

A.fold = []; A.flip = [];
if s > 0
    De = logspace(log10(0.5), log10(400), 1500);
    z  = linspace(-14, 14, 1500);                 % g = logística(z), cubre g en (1e-6, 1-1e-6)
    [DE, Z] = meshgrid(De, z);
    G  = 1 ./ (1 + exp(-Z));
    E  = (p.c + p.a * DE.^(-p.alfa)) ./ (1 - p.kappa * p.Ue * G ./ DE);
    DD = DE - p.Ue * G;
    TH = E + s * Z;
    rho  = p.Ue * G ./ DE;
    dFdg = p.kappa * E .* p.Ue .* DD ./ DE.^2 - p.alfa * p.a * p.Ue * DE.^(-p.alfa - 1);
    DF   = p.kappa * rho + dFdg .* (-G .* (1 - G) / s);
    DF(DD <= 0) = NaN;
    A.fold = curva(De, z, DF, 1, p, s);
    A.flip = curva(De, z, DF, -1, p, s);
end
end

function C = curva(De, z, DF, nivel, p, s)
% Línea de nivel DF = nivel en el plano (De, z), llevada al plano (D, theta).
M = contourc(De, z, DF, [nivel nivel]);
C = struct('D', {}, 'theta', {}, 'e', {});
k = 1;
while k < size(M, 2)
    n = M(2, k); de = M(1, k+1:k+n); zz = M(2, k+1:k+n); k = k + n + 1;
    g  = 1 ./ (1 + exp(-zz));
    e  = (p.c + p.a * de.^(-p.alfa)) ./ (1 - p.kappa * p.Ue * g ./ de);
    D  = de - p.Ue * g;
    ok = D > 0;
    if nnz(ok) > 5
        C(end+1) = struct('D', D(ok), 'theta', e(ok) + s * zz(ok), 'e', e(ok)); %#ok<AGROW>
    end
end
end
