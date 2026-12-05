export function getFormatLabel(format) {
    const normalizedFormat = format?.trim();

    const labels = {
        DVD: 'DVD',
        BLURAY: 'Blu-ray',
        VHS: 'VHS',
        COMPILED_DVD: 'Comp. DVD',
        COMPILED_BLURAY: 'Comp. Blu-ray',
    }

    return labels[normalizedFormat] || format || 'Formato desconocido';
}