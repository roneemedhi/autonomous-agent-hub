export const MAX_INPUT: number;
export function clampNumber(value: unknown, min?: number, max?: number): number;
export function clampPercent(value: unknown): number;
export function clampText(value: unknown, max?: number): string;
export function clampMoney(value: unknown): number;
export function formatMoney(value: unknown, decimals?: number): string;
export function formatDuration(seconds: unknown): string;
export function sanitizeRuns<T>(runs: unknown): T[];
