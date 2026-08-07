// Defaults live in the signature — no `props.text || "Click me"` needed.
function Button({ text = "Click me", variant = "primary", disabled = false }) {
  return (
    <button className={`btn btn-${variant}`} disabled={disabled}>
      {text}
    </button>
  );
}

export default Button;

