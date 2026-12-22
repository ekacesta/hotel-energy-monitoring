
import { AlertTriangle, Clock } from "lucide-react";
import { useSCADAStore } from "../../../store/useSCADAStore";

const severityStyles: Record<string, string> = {
  critical: "border-red-500/30 bg-red-500/10 text-red-400",
  major: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  minor: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-400",
};

export default function AlarmSummary() {
  const alarms = useSCADAStore((state) => state.alarms);

  return (
    <section className="rounded-xl border border-slate-700/70 bg-[#111C32] p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">
            ACTIVE ALARMS
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Abnormal equipment notifications
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <span className="rounded-md bg-red-500/15 px-2 py-1 text-xs font-bold text-red-400">
            {alarms.length}
          </span>
        </div>
      </div>

      {alarms.length === 0 ? (
        <div className="flex min-h-40 flex-col items-center justify-center text-center">
          <div className="mb-3 rounded-full bg-emerald-500/10 p-3">
            <AlertTriangle className="h-6 w-6 text-emerald-400" />
          </div>

          <p className="text-sm font-medium text-emerald-400">
            No Active Alarms
          </p>

          <p className="mt-1 text-xs text-slate-500">
            All monitored equipment is operating normally.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {alarms.map((alarm) => (
            <div
              key={alarm.id}
              className="rounded-lg border border-slate-700/70 bg-[#0B1425] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-slate-200">
                  {alarm.equipmentName}
                </p>

                <span
                  className={`rounded-md border px-2 py-1 text-[10px] font-bold uppercase ${severityStyles[alarm.severity]}`}
                >
                  {alarm.severity}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {alarm.message}
              </p>

              <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                <Clock className="h-3 w-3" />
                {new Date(alarm.timestamp).toLocaleTimeString("id-ID")}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
