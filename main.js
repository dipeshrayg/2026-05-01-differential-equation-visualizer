import { getExamples, loadExample } from "./examples.js";
import { drawPhasePortrait, drawTimeSeries, draw3DPlot } from "./visualizer.js";
import { parseEquation, rungeKutta } from "./solver.js";

document.addEventListener("DOMContentLoaded", () => {
    const equationInput = document.getElementById("equation-input");
    const initialConditionsInput = document.getElementById("initial-conditions");
    const predefinedExamplesDropdown = document.getElementById("predefined-examples");
    const parameterSlidersContainer = document.getElementById("parameter-sliders");
    const exportJsonButton = document.getElementById("export-json");
    const exportImageButton = document.getElementById("export-image");
    const visualizationCanvas = document.getElementById("visualization-canvas");
    const visualizationContext = visualizationCanvas.getContext("2d");
    const plotContainer = document.getElementById("3d-plot-container");
    const visualizationModeRadios = document.getElementsByName("visual-mode");

    let appState = {
        equation: "dy/dx = x + y",
        initialConditions: { x: 0, y: 1 },
        parameters: {},
        visualizationMode: "phase-portrait",
        results: null
    };

    function initializeExamplesDropdown() {
        const examples = getExamples();
        examples.forEach(example => {
            const option = document.createElement("option");
            option.value = example.name;
            option.textContent = example.name;
            predefinedExamplesDropdown.appendChild(option);
        });
    }

    function updateAppState() {
        try {
            const equation = equationInput.value.trim();
            const initialConditions = parseInitialConditions(initialConditionsInput.value.trim());

            appState.equation = equation;
            appState.initialConditions = initialConditions;
            appState.parameters = getSliderValues();
            appState.visualizationMode = getSelectedVisualizationMode();

            updateVisualization();
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    }

    function parseInitialConditions(input) {
        if (!input) {
            return {};
        }

        const conditions = {};
        input.split(",").forEach(pair => {
            const [key, value] = pair.split("=").map(item => item.trim());
            if (key && value) {
                const parsedValue = parseFloat(value);
                if (isNaN(parsedValue)) {
                    throw new Error(`Invalid initial condition: ${key}=${value}`);
                }
                conditions[key] = parsedValue;
            } else {
                throw new Error("Initial conditions must be in the format x=0, y=1");
            }
        });
        return conditions;
    }

    function getSliderValues() {
        const sliders = parameterSlidersContainer.querySelectorAll("input[type=range]");
        const values = {};
        sliders.forEach(slider => {
            values[slider.name] = parseFloat(slider.value);
        });
        return values;
    }

    function getSelectedVisualizationMode() {
        for (const radio of visualizationModeRadios) {
            if (radio.checked) {
                return radio.value;
            }
        }
        return "phase-portrait";
    }

    async function updateVisualization() {
        clearCanvas();

        try {
            const equation = parseEquation(appState.equation);
            const solutions = rungeKutta(equation, appState.initialConditions, 0.1, 100);

            appState.results = solutions;

            switch (appState.visualizationMode) {
                case "phase-portrait":
                    drawPhasePortrait(visualizationContext, solutions);
                    exportImageButton.disabled = false;
                    exportImageButton.title = "Export the visualization as an image.";
                    break;
                case "time-series":
                    drawTimeSeries(plotContainer, solutions);
                    exportImageButton.disabled = true;
                    exportImageButton.title = "Image export is only available for Phase Portrait mode.";
                    break;
                case "3d-plot":
                    draw3DPlot(plotContainer, solutions);
                    exportImageButton.disabled = true;
                    exportImageButton.title = "Image export is only available for Phase Portrait mode.";
                    break;
                default:
                    throw new Error("Unknown visualization mode.");
            }
        } catch (error) {
            alert(`Visualization error: ${error.message}`);
        }
    }

    function clearCanvas() {
        visualizationContext.clearRect(0, 0, visualizationCanvas.width, visualizationCanvas.height);
        plotContainer.style.display = "none";
    }

    function onExampleSelect() {
        const selectedExampleName = predefinedExamplesDropdown.value;
        const example = loadExample(selectedExampleName);

        equationInput.value = example.equation;
        initialConditionsInput.value = Object.entries(example.initialConditions)
            .map(([key, value]) => `${key}=${value}`)
            .join(", ");

        updateParameterSliders(example.parameters);
        updateAppState();
    }

    function updateParameterSliders(parameters) {
        parameterSlidersContainer.innerHTML = "";
        for (const [name, value] of Object.entries(parameters)) {
            const sliderContainer = document.createElement("div");
            sliderContainer.className = "slider-container";

            const label = document.createElement("label");
            label.textContent = `${name}:`;
            label.setAttribute("for", name);

            const slider = document.createElement("input");
            slider.type = "range";
            slider.name = name;
            slider.id = name;
            slider.min = value.min;
            slider.max = value.max;
            slider.step = value.step;
            slider.value = value.default;
            slider.addEventListener("input", updateAppState);

            sliderContainer.appendChild(label);
            sliderContainer.appendChild(slider);
            parameterSlidersContainer.appendChild(sliderContainer);
        }
    }

    function exportResultsAsJson() {
        if (!appState.results) {
            alert("No results to export.");
            return;
        }

        const blob = new Blob([JSON.stringify(appState.results)], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "results.json";
        link.click();
    }

    function exportCanvasAsImage() {
        if (appState.visualizationMode !== "phase-portrait") {
            return;
        }

        const link = document.createElement("a");
        link.href = visualizationCanvas.toDataURL("image/png");
        link.download = "visualization.png";
        link.click();
    }

    equationInput.addEventListener("input", updateAppState);
    initialConditionsInput.addEventListener("input", updateAppState);
    predefinedExamplesDropdown.addEventListener("change", onExampleSelect);
    exportJsonButton.addEventListener("click", exportResultsAsJson);
    exportImageButton.addEventListener("click", exportCanvasAsImage);

    visualizationModeRadios.forEach(radio => {
        radio.addEventListener("change", updateAppState);
    });

    initializeExamplesDropdown();
    const defaultExample = getExamples()[0];
    equationInput.value = defaultExample.equation;
    initialConditionsInput.value = Object.entries(defaultExample.initialConditions)
        .map(([key, value]) => `${key}=${value}`)
        .join(", ");
    updateParameterSliders(defaultExample.parameters);
    updateAppState();
});