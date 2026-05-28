const WIDTH = 41;

export const rowMaker = (label: string, value: string) => {
    const padding = WIDTH - label.length - value.length - 4;
    return `│ ${label}${" ".repeat(padding)}${value} │`;
}