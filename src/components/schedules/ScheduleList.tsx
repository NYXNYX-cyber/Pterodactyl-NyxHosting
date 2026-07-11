"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

interface ScheduleTask {
  id: number;
  action: string;
  payload: string;
  time_offset: number;
  continue_on_failure: boolean;
}

interface ScheduleEntry {
  id: number;
  name: string;
  cron: { day_of_week: string; day_of_month: string; hour: string; minute: string; month: string };
  is_active: boolean;
  is_processing: boolean;
  only_when_online: boolean;
  last_run_at: string | null;
  next_run_at: string | null;
  relationships?: { tasks?: { data: { attributes: ScheduleTask }[] } };
}

function cronToDescription(cron: ScheduleEntry["cron"]): string {
  const { minute, hour, day_of_month, month, day_of_week } = cron;
  if (day_of_week !== "*") return `Every ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][parseInt(day_of_week)||0]} at ${hour}:${minute.padStart(2,"0")}`;
  if (day_of_month !== "*") return `Day ${day_of_month} at ${hour}:${minute.padStart(2,"0")}`;
  if (hour !== "*" && minute !== "*") return `Daily at ${hour}:${minute.padStart(2,"0")}`;
  if (minute !== "*") return `Every ${minute} minutes past the hour`;
  return "Custom";
}

interface ScheduleListProps {
  serverId: string;
}

export function ScheduleList({ serverId }: ScheduleListProps) {
  const t = useTranslations();
  const qc = useQueryClient();
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [formName, setFormName] = useState("");
  const [cronMinute, setCronMinute] = useState("0");
  const [cronHour, setCronHour] = useState("3");
  const [cronDOM, setCronDOM] = useState("*");
  const [cronMonth, setCronMonth] = useState("*");
  const [cronDOW, setCronDOW] = useState("*");
  const [onlyOnline, setOnlyOnline] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [creating, setCreating] = useState(false);
  const [taskAction, setTaskAction] = useState("command");
  const [taskPayload, setTaskPayload] = useState("");
  const [taskDelay, setTaskDelay] = useState(0);
  const [addingTask, setAddingTask] = useState(false);

  const { data, isLoading, error } = useQuery<{ data: { attributes: ScheduleEntry }[] }>({
    queryKey: ["schedules", serverId],
    queryFn: async () => {
      const res = await fetch(`/api/servers/${serverId}/schedules`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const schedules = data?.data || [];

  const handleCreate = async () => {
    if (!formName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`/api/servers/${serverId}/schedules`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          minute: cronMinute,
          hour: cronHour,
          day_of_month: cronDOM,
          month: cronMonth,
          day_of_week: cronDOW,
          is_active: isActive,
          only_when_online: onlyOnline,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      resetForm();
      qc.invalidateQueries({ queryKey: ["schedules", serverId] });
    } catch { /* ignored */ } finally { setCreating(false); }
  };

  const handleToggleActive = async (scheduleId: number, current: boolean) => {
    try {
      await fetch(`/api/servers/${serverId}/schedules/${scheduleId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !current }),
      });
      qc.invalidateQueries({ queryKey: ["schedules", serverId] });
    } catch { /* ignored */ }
  };

  const handleDelete = async (scheduleId: number) => {
    try {
      await fetch(`/api/servers/${serverId}/schedules/${scheduleId}`, { method: "DELETE" });
      qc.invalidateQueries({ queryKey: ["schedules", serverId] });
    } catch { /* ignored */ }
  };

  const handleAddTask = async (scheduleId: number) => {
    if (!taskPayload.trim()) return;
    setAddingTask(true);
    try {
      await fetch(`/api/servers/${serverId}/schedules/${scheduleId}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: taskAction, payload: taskPayload, time_offset: taskDelay, continue_on_failure: false }),
      });
      setTaskPayload("");
      setTaskDelay(0);
      qc.invalidateQueries({ queryKey: ["schedules", serverId] });
    } catch { /* ignored */ } finally { setAddingTask(false); }
  };

  const handleDeleteTask = async (scheduleId: number, taskId: number) => {
    try {
      await fetch(`/api/servers/${serverId}/schedules/${scheduleId}/tasks/${taskId}`, { method: "DELETE" });
      qc.invalidateQueries({ queryKey: ["schedules", serverId] });
    } catch { /* ignored */ }
  };

  const resetForm = () => {
    setFormName("");
    setShowCreate(false);
    setCronMinute("0"); setCronHour("3"); setCronDOM("*"); setCronMonth("*"); setCronDOW("*");
    setOnlyOnline(false); setIsActive(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <p className="text-danger text-sm">{t("common.error")}</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-text-primary">{t("schedules.title")}</h2>
        <button
          onClick={() => setShowCreate(true)}
          className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t("schedules.create")}
        </button>
      </div>

      {schedules.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl flex flex-col items-center justify-center py-16 gap-3">
          <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-text-muted text-sm">{t("schedules.empty")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {schedules.map((s) => {
            const attrs = s.attributes;
            const tasks = attrs.relationships?.tasks?.data || [];
            const isExpanded = expanded === attrs.id;

            return (
              <div key={attrs.id} className="bg-surface border border-border rounded-xl overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-text-primary">{attrs.name}</h3>
                        {attrs.is_processing && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                      </div>
                      <p className="text-xs text-text-muted mt-0.5">{cronToDescription(attrs.cron)}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={attrs.is_active}
                          onChange={() => handleToggleActive(attrs.id, attrs.is_active)}
                          className="sr-only peer"
                        />
                        <div className="w-8 h-4 bg-surface-alt rounded-full peer peer-checked:bg-primary transition-colors" />
                        <div className="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
                      </label>
                      <button
                        onClick={() => setExpanded(isExpanded ? null : attrs.id)}
                        className="p-1 rounded text-text-muted hover:text-text-primary transition-colors"
                      >
                        <svg className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(attrs.id)}
                        className="p-1 rounded text-text-muted hover:text-danger transition-colors"
                        title={t("schedules.delete")}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-text-muted">
                    <span>{t("schedules.nextRun")}: {attrs.next_run_at ? new Date(attrs.next_run_at).toLocaleString() : t("schedules.never")}</span>
                    <span>{t("schedules.lastRun")}: {attrs.last_run_at ? new Date(attrs.last_run_at).toLocaleString() : t("schedules.never")}</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-border p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-text-primary">{t("schedules.tasks")} ({tasks.length})</h4>
                    </div>
                    {tasks.map((task) => (
                      <div key={task.attributes.id} className="flex items-center gap-3 text-sm bg-background rounded-lg p-3">
                        <span className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary font-mono uppercase">{task.attributes.action}</span>
                        <span className="text-text-primary font-mono flex-1 truncate">{task.attributes.payload || "\u2014"}</span>
                        <span className="text-text-muted text-xs">{task.attributes.time_offset}s</span>
                        <button
                          onClick={() => handleDeleteTask(attrs.id, task.attributes.id)}
                          className="p-1 rounded text-text-muted hover:text-danger transition-colors"
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={resetForm}>
          <div className="bg-surface border border-border rounded-xl w-full max-w-sm m-4 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-text-primary mb-4">{t("schedules.create")}</h3>
            <label className="block text-xs text-text-muted mb-1">{t("schedules.name")}</label>
            <input autoFocus value={formName} onChange={(e) => setFormName(e.target.value)} className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary mb-3" />
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <label className="block text-xs text-text-muted mb-1">Minute</label>
                <input value={cronMinute} onChange={(e) => setCronMinute(e.target.value)} className="w-full px-2 py-1.5 bg-background border border-border rounded text-sm text-text-primary" />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1">Hour</label>
                <input value={cronHour} onChange={(e) => setCronHour(e.target.value)} className="w-full px-2 py-1.5 bg-background border border-border rounded text-sm text-text-primary" />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1">Day of Month</label>
                <input value={cronDOM} onChange={(e) => setCronDOM(e.target.value)} className="w-full px-2 py-1.5 bg-background border border-border rounded text-sm text-text-primary" />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1">Month</label>
                <input value={cronMonth} onChange={(e) => setCronMonth(e.target.value)} className="w-full px-2 py-1.5 bg-background border border-border rounded text-sm text-text-primary" />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1">Day of Week</label>
                <input value={cronDOW} onChange={(e) => setCronDOW(e.target.value)} className="w-full px-2 py-1.5 bg-background border border-border rounded text-sm text-text-primary" />
              </div>
            </div>
            <label className="flex items-center gap-2 mb-2 cursor-pointer">
              <input type="checkbox" checked={onlyOnline} onChange={(e) => setOnlyOnline(e.target.checked)} className="rounded" />
              <span className="text-sm text-text-muted">{t("schedules.onlyWhenOnline")}</span>
            </label>
            <label className="flex items-center gap-2 mb-4 cursor-pointer">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded" />
              <span className="text-sm text-text-muted">{t("schedules.active")}</span>
            </label>
            <div className="flex justify-end gap-2">
              <button onClick={resetForm} className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary transition-colors">{t("common.cancel")}</button>
              <button onClick={handleCreate} disabled={creating || !formName.trim()} className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors">
                {creating ? t("common.loading") : t("schedules.create")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
