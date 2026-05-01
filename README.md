# Differential Equation Visualizer

An interactive tool to visualize the solutions of differential equations with real-time parameter adjustments.

## Overview

The Differential Equation Visualizer is a web-based tool that empowers users to:

- Explore solutions of differential equations numerically.
- Visualize phase portraits, time evolutions, and 3D plots.
- Experiment with predefined examples or define their own equations.
- Adjust parameters dynamically and observe the resulting changes in real-time.
- Export results as JSON or images.

This application is designed for students, educators, and anyone interested in understanding the behavior of differential equations through dynamic graphical representations.

## Features

### Interactive Controls

- **Equation Input**: Enter a differential equation in the form `dy/dx = <expression>`.
- **Initial Conditions**: Define initial conditions for the solver, e.g., `x=0, y=1`.
- **Parameter Sliders**: Dynamically adjust parameters such as coefficients used in equations.
- **Predefined Examples**: Load commonly studied differential equations like logistic growth or harmonic oscillators.
- **Visualization Modes**:
  - Phase Portrait: Displays trajectories in the phase plane.
  - Time Series: Graphs the evolution of variables over time.
  - 3D Plot: Generates a 3D visualization of the solution.
- **Export Options**: Save simulation results as a JSON file for further analysis or export current visualizations as images.

### Visualization

- **Canvas 2D**: Phase portraits rendered with customizable scaling.
- **Plotly.js**:
  - High-quality interactive 2D plots for time-series graphs.
  - Fully responsive 3D plots.

### Responsive Design

The application adapts its layout to various screen sizes, ensuring usability on both desktop and mobile devices. It also supports light and dark themes, which automatically adjust based on the user's system preferences.

## How It Works

1. **Input Handling**: Users can input custom differential equations, initial conditions, and parameters via the control panel.
2. **Numerical Solver**: The solver uses the 4th-order Runge-Kutta method to compute numerical solutions to the equations.
3. **Visualization Rendering**: Results are dynamically rendered as phase portraits, time-series plots, or 3D graphs using Canvas 2D and Plotly.js.
4. **Real-Time Updates**: Changing parameters or switching modes triggers instant updates to the visualization.

## Getting Started

### System Requirements

- A modern web browser (e.g., Chrome, Firefox, Edge).

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/differential-equation-visualizer.git
   ```
2. Navigate to the project directory:
   ```
   cd differential-equation-visualizer
   ```
3. Open `index.html` in your browser.

Alternatively, access the application directly via GitHub Pages.

### Using the Application

1. Navigate to the application's control panel.
2. Enter a differential equation in the input field or select a predefined example.
3. Adjust initial conditions and parameters as desired.
4. Choose a visualization mode (Phase Portrait, Time Series, or 3D Plot).
5. View the dynamic rendering in real-time.
6. Export results using the "Export as JSON" or "Export as Image" buttons.

## Technical Notes

### Key Algorithms

1. **Equation Parsing**: Equations are interpreted using [Math.js](https://mathjs.org/) to transform user input into executable mathematical functions.
2. **Numerical Solution**: Implements the 4th-order Runge-Kutta method to compute solutions efficiently.
3. **Dynamic Visualization**: Integration of [Plotly.js](https://plotly.com/javascript/) ensures precise rendering of time-series and 3D plots.

### External Libraries

- **Math.js**: Used for parsing and evaluating mathematical expressions.
- **Plotly.js**: Provides responsive and interactive plotting capabilities.

### Responsive Design

The application is designed with accessibility and usability in mind, featuring:

- Mobile-friendly layouts using CSS media queries.
- Light and dark themes based on `prefers-color-scheme`.
- Aria labels and semantic elements for improved accessibility.

## Safety Statement

This project complies with GitHub's Terms of Service. It operates entirely within the browser, processing user-provided or predefined equations without external data connections or logging. All computations are performed locally, ensuring the privacy and security of user data.

## Predefined Examples

Explore the following included examples:

1. **Simple Linear**: `dy/dx = x + y`
2. **Logistic Growth**: `dy/dx = r * y * (1 - y / K)`
3. **Harmonic Oscillator**: `dy/dx = -k * y`
4. **Van der Pol Oscillator**: `dy/dx = mu * (1 - y^2) * y - y`
5. **Exponential Decay**: `dy/dx = -lambda * y`

These examples help users understand various categories of differential equations.

## Contributing

Contributions are welcome! If you'd like to improve this project, please fork the repository and submit a pull request.

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

## Acknowledgments

- [Math.js](https://mathjs.org/) for robust equation parsing.
- [Plotly.js](https://plotly.com/javascript/) for interactive plotting capabilities.

---

Enjoy exploring the fascinating world of differential equations!