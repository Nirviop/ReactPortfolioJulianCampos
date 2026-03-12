import "./CalcButton.css"

export const CalcButton = ({ children, onClick, variant = "number" }) => {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
};