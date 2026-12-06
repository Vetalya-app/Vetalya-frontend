"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useCallback, useState, useSyncExternalStore } from "react";
import {
  formatAppointmentDate,
  isAppointmentDate,
} from "@/lib/formatting/appointment-date";
import { Dialog } from "./dialog";
import styles from "./collection-controls.module.css";

type Choice = { value: string; label: string };
export type FilterValues = Record<string, string[]>;
export type DateRange = { from: string; to: string };
export type FilterGroup = { name: string; label: string; options: Choice[] };

export function filterChoices(values: (string | undefined)[]): Choice[] {
  return [...new Set(values.filter((value): value is string => !!value))]
    .sort((left, right) => left.localeCompare(right, "en-IN"))
    .map((value) => ({ value, label: value }));
}

export function matchesFilter(
  options: readonly string[] | undefined,
  value?: string,
) {
  return !options?.length || options.includes(value ?? "");
}

export function matchesDateRange(range: DateRange, date?: string) {
  return (
    (!range.from && !range.to) ||
    (isAppointmentDate(date) &&
      (!range.from || date >= range.from) &&
      (!range.to || date <= range.to))
  );
}

export function withFilter(values: FilterValues, key: string, items: string[]) {
  return { ...values, [key]: items };
}

const mediaQuery = "(max-width: 640px)";

export function useViewPreference<T extends string>(
  page: string,
  options: readonly T[],
  desktop: T,
  mobile = desktop,
  narrowViewport = mediaQuery,
) {
  const key = `vetalya-view:${page}`;
  const [preferred, setPreferred] = useState<T>();
  const subscribe = useCallback(
    (onChange: () => void) => {
      const query = window.matchMedia(narrowViewport);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    [narrowViewport],
  );
  const initial = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const stored = window.localStorage.getItem(key);
        const allowed = options.find((option) => option === stored);
        if (allowed) return allowed;
      } catch {
        // View selection still works when storage is unavailable.
      }
      return window.matchMedia(narrowViewport).matches ? mobile : desktop;
    },
    () => desktop,
  );

  function select(view: T) {
    setPreferred(view);
    try {
      window.localStorage.setItem(key, view);
    } catch {
      // Keep the selection in memory for this page.
    }
  }

  return [preferred ?? initial, select] as const;
}

export function CollectionFilters({
  groups,
  values,
  onChange,
  range,
  onRange,
  onClear,
}: {
  groups: FilterGroup[];
  values: FilterValues;
  onChange: (values: FilterValues) => void;
  range?: DateRange;
  onRange?: (range: DateRange) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = groups.flatMap((group) =>
    (values[group.name] ?? []).map((value) => ({
      key: `${group.name}:${value}`,
      label:
        group.options.find((option) => option.value === value)?.label ?? value,
      remove: () =>
        onChange(
          withFilter(
            values,
            group.name,
            (values[group.name] ?? []).filter((item) => item !== value),
          ),
        ),
    })),
  );
  if (range && onRange) {
    if (range.from)
      selected.push({
        key: "from",
        label: `From ${formatAppointmentDate(range.from)}`,
        remove: () => onRange({ ...range, from: "" }),
      });
    if (range.to)
      selected.push({
        key: "to",
        label: `To ${formatAppointmentDate(range.to)}`,
        remove: () => onRange({ ...range, to: "" }),
      });
  }
  if (!groups.length && !range) return null;

  return (
    <>
      <button
        className={styles.filtersButton}
        type="button"
        onClick={() => setOpen(true)}
      >
        <SlidersHorizontal size={15} aria-hidden="true" />
        Filters{selected.length ? ` (${selected.length})` : ""}
      </button>
      {selected.length > 0 && (
        <div
          className={styles.activeFilters}
          aria-label="Active filters"
          role="group"
        >
          {selected.map(({ key, label, remove }) => (
            <button
              key={key}
              type="button"
              className={styles.chip}
              aria-label={`Remove filter ${label}`}
              onClick={remove}
            >
              {label}
              <X size={14} aria-hidden="true" />
            </button>
          ))}
          <button type="button" onClick={onClear}>
            Clear filters
          </button>
        </div>
      )}
      {open && (
        <Dialog title="Filters" onClose={() => setOpen(false)}>
          <div className={styles.groups}>
            {groups.map(({ name, label, options }) => (
              <fieldset key={name}>
                <legend>{label}</legend>
                {options.length === 0 && <p>No options available</p>}
                {options.map((option) => {
                  const current = values[name] ?? [];
                  return (
                    <label className={styles.choice} key={option.value}>
                      <input
                        type="checkbox"
                        checked={current.includes(option.value)}
                        onChange={(event) =>
                          onChange(
                            withFilter(
                              values,
                              name,
                              event.target.checked
                                ? [...current, option.value]
                                : current.filter(
                                    (value) => value !== option.value,
                                  ),
                            ),
                          )
                        }
                      />
                      {option.label}
                    </label>
                  );
                })}
              </fieldset>
            ))}
            {range && onRange && (
              <fieldset className={styles.dates}>
                <legend>Recorded date</legend>
                <label>
                  From date
                  <input
                    type="date"
                    value={range.from}
                    max={range.to || undefined}
                    onChange={(event) =>
                      onRange({ ...range, from: event.target.value })
                    }
                  />
                </label>
                <label>
                  To date
                  <input
                    type="date"
                    value={range.to}
                    min={range.from || undefined}
                    onChange={(event) =>
                      onRange({ ...range, to: event.target.value })
                    }
                  />
                </label>
              </fieldset>
            )}
          </div>
          <div className="actions">
            <button type="button" onClick={onClear}>
              Clear filters
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => setOpen(false)}
            >
              Done
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}

export function QuickFilter({
  name,
  allLabel,
  options,
  selected,
  onChange,
}: {
  name: string;
  allLabel: string;
  options: Choice[];
  selected?: string[];
  onChange: (values: string[]) => void;
}) {
  const multiple = (selected?.length ?? 0) > 1;
  const multipleValue = "\u0000";
  return (
    <select
      aria-label={name}
      value={multiple ? multipleValue : (selected?.[0] ?? "")}
      onChange={(event) => {
        const value = event.target.value;
        if (value !== multipleValue) onChange(value ? [value] : []);
      }}
    >
      <option value="">{allLabel}</option>
      {multiple && <option value={multipleValue}>Multiple selected</option>}
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
