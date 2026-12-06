"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { ListOptions } from "@/contracts/records";
import type {
  DateRange,
  FilterValues,
} from "@/components/ui/collection-controls";

type DirectoryControls = {
  search: string;
  filters: FilterValues;
  range: DateRange;
  page: number;
  sort?: ListOptions["sort"];
};

type NavigationState = {
  directories: Record<string, DirectoryControls>;
  schedules: Partial<Record<"calendar" | "dashboard", ScheduleControls>>;
};

export type ScheduleControls = {
  filters: FilterValues;
  range: DateRange;
  search: string;
  sort: "time" | "latest" | "pet";
};

const NavigationContext = createContext<{
  state: NavigationState;
  setState: Dispatch<SetStateAction<NavigationState>>;
} | null>(null);

export function PetChartNavigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, setState] = useState<NavigationState>({
    directories: {},
    schedules: {},
  });
  return (
    <NavigationContext.Provider value={{ state, setState }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useDirectoryControls(
  key: string | undefined,
  defaults: DirectoryControls,
) {
  const navigation = useContext(NavigationContext);
  const [localControls, setLocalControls] = useState(defaults);
  const controls = (key && navigation?.state.directories[key]) || localControls;

  function update(patch: Partial<DirectoryControls>) {
    if (key && navigation) {
      navigation.setState((state) => ({
        ...state,
        directories: {
          ...state.directories,
          [key]: { ...(state.directories[key] ?? defaults), ...patch },
        },
      }));
    } else {
      setLocalControls((current) => ({ ...current, ...patch }));
    }
  }

  return [controls, update] as const;
}

const allAppointments: ScheduleControls = {
  filters: {},
  range: { from: "", to: "" },
  search: "",
  sort: "time",
};

export function useScheduleControls(source: "calendar" | "dashboard") {
  const navigation = useContext(NavigationContext);
  const [local, setLocal] = useState(allAppointments);
  const controls = navigation?.state.schedules[source] ?? local;

  function update(patch: Partial<ScheduleControls>) {
    if (navigation) {
      navigation.setState((state) => ({
        ...state,
        schedules: {
          ...state.schedules,
          [source]: {
            ...(state.schedules[source] ?? allAppointments),
            ...patch,
          },
        },
      }));
    } else {
      setLocal((current) => ({ ...current, ...patch }));
    }
  }

  return [controls, update] as const;
}
