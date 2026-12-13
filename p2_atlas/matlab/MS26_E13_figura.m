function f = MS26_E13_figura(ancho, alto)
%MS26_E13_FIGURA  Figura con tema claro (independiente del tema del escritorio).
% Con MATLAB abierto la figura se ve en pantalla; en modo -batch queda oculta.
if batchStartupOptionUsed, vis = 'off'; else, vis = 'on'; end
f = figure('Visible', vis, 'Units', 'centimeters', 'Position', [0 0 ancho alto], 'Color', 'w');
if isprop(f, 'Theme'), f.Theme = 'light'; end
end
