import "./NotesButton.css";

const NotesButton = ({onClick, text, className}) => {
  return (
    <>
      <button className={`btn ${className}`} onClick={onClick}>{text}</button>
    </>
  );
};

export default NotesButton;

/* sin destructurar seria asi:
const NotesButton = (props) => {
  return (
    <button onClick={props.onClick}>
      {props.text}
    </button>
  );
}; */