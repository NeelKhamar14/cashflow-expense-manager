export default function PanelHeading({ title, subtitle }) {
  return (
    <div className="paneltitle">
      <b>{title}</b>
      <small>{subtitle}</small>
    </div>
  );
}
