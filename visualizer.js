/*
 * visualizer.js
 * Handles rendering of visual components and plots using Canvas 2D and Plotly.js.
 */

/**
 * Draws a phase portrait on the canvas.
 * @param {Object} ctx - The canvas 2D rendering context.
 * @param {Array} data - Array of solution points, each an object with x and y properties.
 */
function drawPhasePortrait(ctx, data) {
    if (!ctx || !data || !data.length) {
        console.error("Invalid parameters provided to drawPhasePortrait.");
        return;
    }

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const canvasWidth = ctx.canvas.width;
    const canvasHeight = ctx.canvas.height;

    // Calculate scaling factors
    const xValues = data.map(point => point.x);
    const yValues = data.map(point => point.y);
    const xMin = Math.min(...xValues);
    const xMax = Math.max(...xValues);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);

    const xScale = canvasWidth / (xMax - xMin);
    const yScale = canvasHeight / (yMax - yMin);

    const xOffset = -xMin * xScale;
    const yOffset = -yMin * yScale;

    // Draw axes
    ctx.strokeStyle = "#ccc";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(xOffset, 0);
    ctx.lineTo(xOffset, canvasHeight);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, canvasHeight - yOffset);
    ctx.lineTo(canvasWidth, canvasHeight - yOffset);
    ctx.stroke();

    // Draw trajectory
    ctx.strokeStyle = "#0077cc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((point, index) => {
        const canvasX = xOffset + point.x * xScale;
        const canvasY = canvasHeight - (yOffset + point.y * yScale);
        if (index === 0) {
            ctx.moveTo(canvasX, canvasY);
        } else {
            ctx.lineTo(canvasX, canvasY);
        }
    });
    ctx.stroke();
}

/**
 * Draws a time series plot using Plotly.js.
 * @param {HTMLElement} container - The HTML element to render the plot inside.
 * @param {Array} data - Array of solution points, each an object with x and y properties.
 */
function drawTimeSeries(container, data) {
    if (!container || !data || !data.length) {
        console.error("Invalid parameters provided to drawTimeSeries.");
        return;
    }

    const xValues = data.map(point => point.x);
    const yValues = data.map(point => point.y);

    const plotData = [{
        x: xValues,
        y: yValues,
        mode: "lines",
        type: "scatter",
        line: { color: "#0077cc" }
    }];

    const layout = {
        title: "Time Evolution",
        xaxis: { title: "x" },
        yaxis: { title: "y" },
        paper_bgcolor: "#f9f9f9",
        plot_bgcolor: "#ffffff",
    };

    Plotly.newPlot(container, plotData, layout, { responsive: true });
    container.style.display = "block"; // Ensure container is visible
}

/**
 * Draws a 3D plot using Plotly.js.
 * @param {HTMLElement} container - The HTML element to render the 3D plot inside.
 * @param {Array} data - Array of solution points, each an object with x, y, and z properties.
 */
function draw3DPlot(container, data) {
    if (!container || !data || !data.length) {
        console.error("Invalid parameters provided to draw3DPlot.");
        return;
    }

    const xValues = data.map(point => point.x);
    const yValues = data.map(point => point.y);
    const zValues = data.map(point => point.z || 0); // Default z to 0 if undefined

    const plotData = [{
        x: xValues,
        y: yValues,
        z: zValues,
        mode: "lines",
        type: "scatter3d",
        line: { color: "#0077cc" }
    }];

    const layout = {
        title: "3D Visualization",
        scene: {
            xaxis: { title: "x" },
            yaxis: { title: "y" },
            zaxis: { title: "z" }
        },
        paper_bgcolor: "#f9f9f9"
    };

    Plotly.newPlot(container, plotData, layout, { responsive: true });
    container.style.display = "block"; // Ensure container is visible
}

// Export functions
export { drawPhasePortrait, drawTimeSeries, draw3DPlot };