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

type DirectoryControls = {
  search: string;
  status: string;
  page: number;
  sort?: ListOptions["sort"];
};

export type ScheduleFilters = { doctor: string; status: string };

type NavigationState = {
  directories: Record<string, DirectoryControls>;
  schedules: Partial<Record<"calendar" | "dashboard", ScheduleFilters>>;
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

const allAppointments: ScheduleFilters = { doctor: "", status: "" };

export function useScheduleFilters(source: "calendar" | "dashboard") {
  const navigation = useContext(NavigationContext);
  const [localFilters, setLocalFilters] = useState(allAppointments);
  const filters = navigation?.state.schedules[source] ?? localFilters;

  function setFilters(next: ScheduleFilters) {
    if (navigation) {
      navigation.setState((state) => ({
        ...state,
        schedules: { ...state.schedules, [source]: next },
      }));
    } else {
      setLocalFilters(next);
    }
  }

  return [filters, setFilters] as const;
}
