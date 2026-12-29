import Button from "./button";

type InfoCardProps = {
  label: string; // small heading, for example "Last workout"
  title: string; // the main line, for example "Upper body"
  detail: string; // the grey line, for example "Yesterday, 4 exercises"
  buttonText: string;
  onButtonClick: () => void;
};

export default function InfoCard({ label, title, detail, buttonText, onButtonClick }: InfoCardProps) {
  return (
    <section className="panel" aria-label={label}>
      <h2 className="panel-title">{label}</h2>
      <p className="panel-main">{title}</p>
      <p className="panel-detail">{detail}</p>
      <Button variant="outline" onClick={onButtonClick}>
        {buttonText}
      </Button>
    </section>
  );
}