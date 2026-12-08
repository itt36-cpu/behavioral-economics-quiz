import { TYPE_KEYS, careerTypes } from "../data/career";

export default function CareerTypeList() {
  return (
    <section className="cr-card">
      <h2 className="cr-h2">全6タイプの解説</h2>
      {TYPE_KEYS.map((key) => (
        <div key={key} className="cr-item">
          {careerTypes[key].emoji} {careerTypes[key].name}
          <small>{careerTypes[key].catchcopy}</small>
        </div>
      ))}
    </section>
  );
}
