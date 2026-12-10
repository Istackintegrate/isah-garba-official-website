export default function Label({ children, center = false }) {
  return (
    <div className={`label ${center ? "center" : ""}`}>
      <span className="label-bar" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
