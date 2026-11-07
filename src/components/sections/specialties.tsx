import { specialties, specialtiesNote } from "@/content/home";

export function Specialties() {
  return (
    <div className="specialties">
      <div className="container specialties-inner">
        {specialties.map(({ icon: Icon, label }) => (
          <span className="specialty" key={label}>
            <Icon aria-hidden="true" />
            {label}
          </span>
        ))}
        <span className="specialties-note">{specialtiesNote}</span>
      </div>
    </div>
  );
}
