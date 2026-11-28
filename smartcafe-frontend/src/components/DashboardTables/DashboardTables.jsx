import Badge from "../ui/Badge";
function DashboardTables({ tables = [] }) {
  if (tables.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-line p-6 text-sm text-muted">
        No tables found.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {tables.map((table) => (
        <div key={table.id} className="rounded-2xl bg-white border border-line p-4 flex items-center justify-between">
          <div>
            <p className="font-display text-sm font-bold text-ink">Table {table.number}</p>
            <p className="text-xs text-muted">{table.seats} seats</p>
          </div>
          <Badge variant={table.status === "OCCUPIED" ? "dark" : "light"}>
            {table.status}
          </Badge>
        </div>
      ))}
    </div>
  );
}
export default DashboardTables;
