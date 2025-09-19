// Constante de Euler para la propagación del error de Newton
const EULER_ERROR = 0.5; // Error de la constante de Euler

// Problema 1: Decaimiento del Carbono-14
function solveC14() {
    // 1. Obtener los valores del formulario
    const halfLife = parseFloat(document.getElementById('c14_half_life').value);
    const percentage = parseFloat(document.getElementById('c14_percentage').value) / 100;
    const halfLifeError = parseFloat(document.getElementById('c14_half_life_error').value);
    const percentageError = parseFloat(document.getElementById('c14_percentage_error').value) / 100;

    // 2. Calcular la constante de decaimiento (k)
    // Formula: k = -ln(2) / vida_media
    const k = -Math.log(2) / halfLife;

    // 3. Calcular la edad (t)
    // Formula: t = ln(f(t)/f(0)) / k
    const age = Math.log(percentage) / k;

    // 4. Propagación del error (∂t/∂k * Δk + ∂t/∂p * Δp)
    // Derivada parcial de t con respecto a k: ∂t/∂k = -ln(p) / k^2
    const dt_dk = -Math.log(percentage) / (k * k);
    // Derivada parcial de t con respecto a p: ∂t/∂p = 1 / (k * p)
    const dt_dp = 1 / (k * percentage);

    // Error en k: Δk = |∂k/∂h * Δh| = |-ln(2) / h^2 * Δh|
    const dk = Math.abs((-Math.log(2) / (halfLife * halfLife)) * halfLifeError);
    
    // Error total
    const totalError = Math.abs(dt_dk * dk) + Math.abs(dt_dp * percentageError);
    
    // 5. Mostrar resultados
    document.getElementById('c14_age').textContent = age.toFixed(0);
    document.getElementById('c14_error').textContent = totalError.toFixed(0);
}

// Problema 2: Ley de Enfriamiento de Newton
function solveNewton() {
    // 1. Obtener valores
    const T_initial = parseFloat(document.getElementById('newton_T1').value);
    const T_measured = parseFloat(document.getElementById('newton_T2').value);
    const T_surroundings = parseFloat(document.getElementById('newton_Ts').value);
    const time_measured_min = parseFloat(document.getElementById('newton_time').value);

    // 2. Convertir a C para los cálculos (opcional pero buena práctica en ciencia)
    const T_initial_C = (T_initial - 32) * 5/9;
    const T_measured_C = (T_measured - 32) * 5/9;
    const T_surroundings_C = (T_surroundings - 32) * 5/9;

    // 3. Calcular la constante k (usando la medición de la primera hora)
    const k = -Math.log((T_measured_C - T_surroundings_C) / (T_initial_C - T_surroundings_C)) / (time_measured_min / 60);

    // 4. Calcular el tiempo de muerte (cuando el cuerpo estaba a 98.6°F)
    // T_cuerpo_muerto = 98.6 °F (asumiendo temperatura normal)
    const T_body_death_C = (98.6 - 32) * 5/9;
    
    const time_of_death_h = -Math.log((T_initial_C - T_surroundings_C) / (T_body_death_C - T_surroundings_C)) / k;

    // 5. Mostrar resultado (sin propagación de error aquí ya que no se dieron errores para las variables de entrada)
    document.getElementById('newton_death_time').textContent = time_of_death_h.toFixed(2);
}