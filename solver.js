/*
 * solver.js
 * Implements numerical methods for solving differential equations.
 */

/**
 * Parses a differential equation string using Math.js.
 * @param {string} equationStr - The differential equation string (e.g., 'dy/dx = x + y').
 * @returns {Function} A function representing the parsed equation, ready for numerical evaluation.
 * @throws {Error} If the equation cannot be parsed.
 */
function parseEquation(equationStr) {
    try {
        const [lhs, rhs] = equationStr.split('=').map(part => part.trim());
        if (lhs !== 'dy/dx') {
            throw new Error("Equation must be of the form 'dy/dx = <expression>'");
        }
        // Parse the RHS of the equation using Math.js
        const parsedEquation = math.parse(rhs);
        const code = parsedEquation.compile();
        return (variables) => code.evaluate(variables);
    } catch (error) {
        throw new Error(`Failed to parse equation: ${error.message}`);
    }
}

/**
 * Solves a first-order ordinary differential equation using the Runge-Kutta method (4th order).
 * @param {Function} equation - The differential equation function (dy/dx = f(x, y)).
 * @param {Object} initialConditions - Object containing initial values for x and y (e.g., { x: 0, y: 1 }).
 * @param {number} stepSize - The step size (h) for the numerical solution.
 * @param {number} numSteps - The number of steps to compute.
 * @returns {Array} Array of objects representing the solution steps, each with x and y values.
 */
function rungeKutta(equation, initialConditions, stepSize, numSteps) {
    const results = [];

    let x = initialConditions.x;
    let y = initialConditions.y;

    results.push({ x, y });

    for (let i = 0; i < numSteps; i++) {
        const k1 = stepSize * equation({ x, y });
        const k2 = stepSize * equation({ x: x + stepSize / 2, y: y + k1 / 2 });
        const k3 = stepSize * equation({ x: x + stepSize / 2, y: y + k2 / 2 });
        const k4 = stepSize * equation({ x: x + stepSize, y: y + k3 });

        y += (k1 + 2 * k2 + 2 * k3 + k4) / 6;
        x += stepSize;

        results.push({ x, y });
    }

    return results;
}

// Export functions for use in other modules
export { parseEquation, rungeKutta };