export function getExamples() {
    return [
        {
            name: "Linear Equation",
            equation: "dy/dx = x + y",
            initialConditions: { x: 0, y: 1 },
            parameters: {
                a: { min: -5, max: 5, step: 0.1, default: 1 },
                b: { min: -5, max: 5, step: 0.1, default: 1 }
            }
        },
        {
            name: "Quadratic Equation",
            equation: "dy/dx = x^2 + y^2",
            initialConditions: { x: 0, y: 0 },
            parameters: {
                c: { min: -10, max: 10, step: 0.1, default: 1 }
            }
        }
    ];
}

export function loadExample(name) {
    const examples = getExamples();
    return examples.find(example => example.name === name);
}