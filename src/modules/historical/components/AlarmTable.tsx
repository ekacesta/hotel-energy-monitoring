
import type { AlarmHistory } from "../../../types";

interface AlarmTableProps {
  alarms: AlarmHistory[];
}

const severityStyles = {
  critical: "bg-red-500/15 text-red-400 border-red-500/30",
  major: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  minor: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  warning: "bg-blue-500/15 text-blue-400 border-blue-500/30",
};

export default function AlarmTable({ alarms }: AlarmTableProps) {
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const activeCount = alarms.filter(
    (alarm) => alarm.eventStatus === "active"
  ).length;

  const clearedCount = alarms.filter(
    (alarm) => alarm.eventStatus === "cleared"
  ).length;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-white">Alarm History</h2>
          <p className="mt-1 text-xs text-slate-400">
            Equipment alarm events and their current status
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-red-500/10 px-3 py-1 font-medium text-red-400">
            {activeCount} Active
          </span>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-400">
            {clearedCount} Cleared
          </span>
        </div>
      </div>

      {alarms.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-700 py-10 text-center">
          <p className="text-sm text-slate-400">
            No alarm history recorded.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase text-slate-500">
                <th className="px-3 py-3">Timestamp</th>
                <th className="px-3 py-3">Equipment</th>
                <th className="px-3 py-3">Message</th>
                <th className="px-3 py-3">Severity</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Cleared At</th>
              </tr>
            </thead>

            <tbody>
              {alarms.map((alarm) => (
                <tr
                  key={alarm.eventId}
                  className="border-b border-slate-800/70 last:border-0"
                >
                  <td className="whitespace-nowrap px-3 py-4 text-slate-400">
                    {formatTimestamp(alarm.timestamp)}
                  </td>

                  <td className="px-3 py-4">
                    <div className="font-medium text-white">
                      {alarm.equipmentName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {alarm.equipmentId}
                    </div>
                  </td>

                  <td className="px-3 py-4 text-slate-300">
                    {alarm.message}
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`rounded-md border px-2 py-1 text-xs font-semibold uppercase ${
                        severityStyles[alarm.severity]
                      }`}
                    >
                      {alarm.severity}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    {alarm.eventStatus === "active" ? (
                      <span className="rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400">
                        Active
                      </span>
                    ) : (
                      <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400">
                        Cleared
                      </span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-slate-400">
                    {alarm.clearedAt
                      ? formatTimestamp(alarm.clearedAt)
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
