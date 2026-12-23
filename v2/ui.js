// icc-aspect v2 – aceleași piese ca în v1/ui.js, cu forma aspectului nou: secțiuni despărțite de o linie subțire, nu cutii cu ramă și umbră.
export * from '../v1/ui.js';
import { cx, btn as btn1 } from '../v1/ui.js';

export const btn = (v, s, e) => btn1(v, s, e).replace(/\bshadow-xs\b/g, '').replace(/\s+/g, ' ');
export const card = 'flex flex-col gap-4 border-0 border-t border-border bg-transparent pt-5 pb-1 text-foreground';
export const cardPad = 'px-0';
export const cardTitle = 'm-0 text-[15px] leading-snug font-semibold';
export const panel = 'border-0 border-t border-border bg-transparent text-foreground';
export const page = 'w-full max-w-[1480px] px-4 sm:px-6 lg:px-8';
export const h1 = 'm-0 text-[22px] leading-tight font-semibold tracking-tight text-foreground';
export const th = 'h-9 px-3 text-left align-middle text-[13px] font-medium whitespace-nowrap normal-case tracking-normal text-muted-foreground bg-transparent';
export const td = 'px-3 py-2.5 align-middle';
export const input = 'h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base text-foreground outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm dark:bg-input/30';
export const badge = 'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-md border px-1.5 py-0.5 text-xs font-medium';
export const badgeOutline = cx(badge, 'border-border text-foreground');
export const badgeSecondary = cx(badge, 'border-transparent bg-secondary text-secondary-foreground');
