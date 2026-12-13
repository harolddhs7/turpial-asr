function p = MS26_E13_parametros()
%MS26_E13_PARAMETROS  Valores nominales del Modelo Semilla (lazo de autoentrenamiento).
%   e(n+1) = c + kappa*rho(e)*e(n) + a*De(e)^(-alfa)
%   De = D + phi*U*g(e)       horas efectivas de entrenamiento
%   rho = phi*U*g(e)/De       fracción del entrenamiento hecha con pseudoetiquetas
%   g(e) = 1/(1+exp((e-theta)/s))   compuerta de confianza (s = 0: escalón)
%
%   Ley de potencia ajustada a Shi et al. (2021), tabla 7, náhuatl, WER de prueba
%   con 10, 20, 50 y 120 h (43,3; 33,3; 24,9; 21,7 %). Ajuste en Datos/ajustes_alfa.m.

p.a     = 140.40;   % %WER * h^alfa   amplitud de la ley de potencia  (ajuste a Shi et al., 2021)
p.alfa  = 0.730;    % adimensional    exponente de escala              (ajuste a Shi et al., 2021)
p.c     = 17.24;    % %WER            piso irreducible                 (ajuste a Shi et al., 2021)
p.U     = 100;      % h               audio sin transcribir disponible (supuesto del escenario)
p.phi   = 0.60;     % adimensional    valor de una hora pseudoetiquetada frente a una transcrita
                    %                 (Kahn et al., 2020: el autoentrenamiento recupera 59,3 % de la brecha)
p.Ue    = p.phi*p.U;% h               audio sin transcribir equivalente

% kappa: fracción del error de las pseudoetiquetas que el modelo aprende.
% Se calibra para que, con D = 10 h, el autoentrenamiento con compuerta abierta reduzca el WER
% un 20,5 % relativo, la mayor reducción que reportan Bartelds et al. (2023).
H   = @(D) p.c + p.a*D.^(-p.alfa);
eL  = @(D,k) (p.c + p.a*(D + p.Ue).^(-p.alfa)) ./ (1 - k*p.Ue./(D + p.Ue));
p.kappa = fzero(@(k) eL(10,k)/H(10) - (1 - 0.205), [0 0.99]);   % = 0,3699

% Parámetros del Atlas
p.D     = 10;       % h       horas transcritas por personas (p1)
p.theta = 37;       % %WER    umbral de la compuerta (p2): se usan pseudoetiquetas si el WER < theta
p.s     = 1;        % pp WER  ancho de la compuerta: incertidumbre al medir el WER en validación
                    %         (con 1000 palabras y WER = 30 %, el error estándar es 1,45 pp)
p.rangoD     = [3 120];   % h     dentro del dominio donde la ley de Shi et al. es creíble (WER < 100 %)
p.rangoTheta = [20 50];   % %WER
end
