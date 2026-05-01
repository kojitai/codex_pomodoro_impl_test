export const ObjectiveInput = ({ objective, onChange }: { objective: string; onChange: (v: string) => void }) => (
  <section className="panel">
    <h3>今回の目的</h3>
    <textarea value={objective} onChange={(e) => onChange(e.target.value)} rows={3} placeholder="今回やること" />
  </section>
);
