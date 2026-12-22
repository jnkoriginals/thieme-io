"use client";
import { createContext, useContext } from "react";
export const English = createContext(false);
export function Local({ de, en }: { de: string; en: string }) {
    return useContext(English) ? en : de;
}
