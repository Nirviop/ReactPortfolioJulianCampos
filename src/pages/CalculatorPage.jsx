import { useState } from "react";
import HeaderComponent from "../components/HeaderComponent";
import { CalcButton } from "../components/CalcButton"

export const CalculatorPage = () => {
  // -------------------------
  // ESTADOS
  // -------------------------

  // Número que se muestra en pantalla (display)
  const [number, setNumber] = useState("0");

  // Primer valor de la operación (antes de apretar + - * /)
  const [firstValue, setFirstValue] = useState(null);

  // Operador seleccionado (+ - * /)
  const [operator, setOperator] = useState(null);

  // Texto que muestra la operación inicial (ej: "12 +")
  const [numInitialOp, setNumInitialOp] = useState("");

  // -------------------------
  // CONFIGURACIÓN DE BOTONES
  // -------------------------

  const buttonsNumber = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const buttonsSigns = ["+", "-", "*", "/"];

  // -------------------------
  // HANDLERS
  // -------------------------

  // Cuando se presiona un número
  const handleClickNumber = (digit) => () => {
    setNumber((prev) =>
      // Si el display es "0", lo reemplaza
      // Si no, concatena el número
      prev === "0" ? digit : prev + digit
    );
  };

  // Cuando se presiona un operador (+ - * /)
  const handleClickOperator = (op) => () => {
    // Guarda el primer número
    setFirstValue(Number(number));

    // Guarda el operador
    setOperator(op);

    // Muestra algo como "12 +"
    setNumInitialOp(number + " " + op);

    // Resetea el display para escribir el segundo número
    setNumber("0");
  };
  
  const handleClear = () => {
    setNumber("0");
    setFirstValue(null);
    setOperator(null);
    setNumInitialOp("");
  };

  // Cuando se presiona "="
  const handleResult = () => {
    // Si no hay operación armada, no hace nada
    if (firstValue === null || operator === null) return;

    const secondValue = Number(number);
    let result;



    // Calcula el resultado según el operador
    switch (operator) {
      case "+":
        result = firstValue + secondValue;
        break;
      case "-":
        result = firstValue - secondValue;
        break;
      case "*":
        result = firstValue * secondValue;
        break;
      case "/":
        // Evita dividir por 0
        result = secondValue === 0 ? "Error" : firstValue / secondValue;
        break;
      default:
        return;
    }

    // Muestra el resultado en pantalla
    setNumber(String(result));

    // Limpia los estados de la operación
    setFirstValue(null);
    setOperator(null);
    setNumInitialOp("");
  };

  // -------------------------
  // RENDER
  // -------------------------

  return (
    <>
      <HeaderComponent />
      <section>
        {/* Botones numéricos */}
        <div>
          {buttonsNumber.map((n) => (
            <CalcButton key={n} variant="number" onClick={handleClickNumber(n)}>
              {n}
            </CalcButton>
          ))}
        </div>

        {/* Botones de operadores */}
        <div>
          {buttonsSigns.map((s) => (
            <CalcButton key={s} variant="operator" onClick={handleClickOperator(s)}>
              {s}
            </CalcButton>
          ))}
        </div>

        {/* Botón del */}
        <div>
          <CalcButton onClick={handleClear} variant="reset">C</CalcButton>
        </div>

        {/* Botón igual */}
        <div>
          <CalcButton onClick={handleResult} variant="equal">=</CalcButton>
        </div>

        {/* Muestra la operación actual (ej: 12 +) */}
        <h2>{numInitialOp || "\u00A0"}</h2>

        {/* Display principal */}
        <h1>{number}</h1>
      </section>
    </>
  );
};