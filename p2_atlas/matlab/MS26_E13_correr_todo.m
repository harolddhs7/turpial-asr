%% MS26_E13_correr_todo.m · Atlas de Simulación Dinámica V0 · MS26_E13
% Reproduce las láminas A1 a A5 y la verificación desde una carpeta limpia.
% MATLAB R2023b o posterior, sin toolboxes adicionales. Tarda entre 3 y 15 minutos según el equipo.
carpeta = fileparts(mfilename('fullpath'));
cd(carpeta); addpath(carpeta);
if ~exist(fullfile(carpeta, 'figuras'), 'dir'), mkdir(fullfile(carpeta, 'figuras')); end
if ~exist(fullfile(carpeta, 'datos'), 'dir'),   mkdir(fullfile(carpeta, 'datos'));   end
pasos = {'MS26_E13_Atlas_codim1', 'MS26_E13_Atlas_nosuave', 'MS26_E13_Atlas_codim2', ...
         'MS26_E13_Atlas_galeria', 'MS26_E13_verificacion'};
total = tic;
for k = 1:numel(pasos)
    fprintf('\n=== %s ===\n', pasos{k});
    t0 = tic;
    run(fullfile(carpeta, [pasos{k} '.m']));
    fprintf('(%.1f s)\n', toc(t0));
end
fprintf('\nAtlas completo en %.1f min. Figuras en figuras/, datos y verificación en datos/.\n', toc(total)/60);

% Con MATLAB abierto (no en modo -batch) las láminas se muestran en pantalla.
if ~batchStartupOptionUsed
    figs = flip(findall(groot, 'Type', 'figure'));
    for k = 1:numel(figs)
        figs(k).Units = 'pixels';
        figs(k).Position(1:2) = [40 + 40*k, 60 + 30*k];
        figs(k).Visible = 'on';
    end
    fprintf('%d láminas abiertas en ventanas (A1, A2, A4, A3 y A5).\n', numel(figs));
end
