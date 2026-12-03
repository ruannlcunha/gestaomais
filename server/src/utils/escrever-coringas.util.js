
export function escreverCoringasUpdate(keys) {
    const coringas = keys
        .map((key, index) => `${key} = $${index + 1}`)
        .join(', ');
    return coringas;
}