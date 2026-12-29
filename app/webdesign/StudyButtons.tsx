import s from "./StudyButtons.module.css";

type Props = {
  label: string;
  options: string[];
  active: number;
  onSelect: (index: number) => void;
};

export function StudyButtons({ label, options, active, onSelect }: Props) {
  return (
    <div className={s.buttons} role="group" aria-label={label}>
      {options.map((title, i) => (
        <button key={title} type="button" aria-pressed={i === active} onClick={() => onSelect(i)}>
          {title}
        </button>
      ))}
    </div>
  );
}
