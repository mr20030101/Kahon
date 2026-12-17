import { useEffect, useRef, useState } from 'react';
import { dueTone, formatCreatedShort, formatDue } from '../lib/dates';
import { PRIORITIES } from '../lib/constants';
import { avatarUrl } from '../lib/profiles';
import {
  Archive02Icon,
  ArrowDataTransferVerticalIcon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowTurnBackwardIcon,
  AtIcon,
  Attachment01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CodeSquareIcon,
  Comment01Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  DragDropVerticalIcon,
  FilterHorizontalIcon,
  GitMergeIcon,
  HighlighterIcon,
  HistoryIcon,
  Home01Icon,
  Image01Icon,
  InboxIcon,
  InformationCircleIcon,
  KanbanIcon,
  LeftToRightBlockQuoteIcon,
  LeftToRightListBulletIcon,
  LeftToRightListNumberIcon,
  Link01Icon,
  ListTreeIcon,
  Logout03Icon,
  Menu01Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  Notification03Icon,
  NotificationOff03Icon,
  PencilEdit02Icon,
  PinIcon,
  PlayIcon,
  PlusSignIcon,
  RepeatIcon,
  Search01Icon,
  SeparatorHorizontalIcon,
  Settings01Icon,
  SmileIcon,
  SmilePlusIcon,
  SourceCodeIcon,
  SparklesIcon,
  StopIcon,
  StopWatchIcon,
  Sun03Icon,
  Table01Icon,
  Tag01Icon,
  Tick02Icon,
  UserCircleIcon,
  UserGroupIcon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

// Icons are Hugeicons' free Stroke Rounded set (MIT, https://hugeicons.com). Each Icon.name is a
// component taking the usual SVG props (width, height, className, style); 18px and a 1.8 stroke
// by default, to match the app's type. Play and Stop are filled, for the floating timer.
const hi = (icon, extra = {}) => (props) => (
  <HugeiconsIcon icon={icon} size={18} strokeWidth={1.8} aria-hidden="true" {...extra} {...props} />
);

export const Icon = {
  plus: hi(PlusSignIcon),
  home: hi(Home01Icon),
  x: hi(Cancel01Icon),
  list: hi(LeftToRightListBulletIcon),
  board: hi(KanbanIcon),
  users: hi(UserGroupIcon),
  trash: hi(Delete02Icon),
  chevron: hi(ArrowRight01Icon),
  inbox: hi(InboxIcon),
  logout: hi(Logout03Icon),
  menu: hi(Menu01Icon),
  sun: hi(Sun03Icon),
  moon: hi(Moon02Icon),
  more: hi(MoreHorizontalIcon),
  subtasks: hi(ListTreeIcon),
  grip: hi(DragDropVerticalIcon),
  bell: hi(Notification03Icon),
  bellOff: hi(NotificationOff03Icon),
  search: hi(Search01Icon),
  filter: hi(FilterHorizontalIcon),
  tag: hi(Tag01Icon),
  repeat: hi(RepeatIcon),
  copy: hi(Copy01Icon),
  move: hi(ArrowRight02Icon),
  merge: hi(GitMergeIcon),
  archive: hi(Archive02Icon),
  calendar: hi(Calendar03Icon),
  edit: hi(PencilEdit02Icon),
  history: hi(HistoryIcon),
  user: hi(UserIcon),
  settings: hi(Settings01Icon),
  link: hi(Link01Icon),
  check: hi(Tick02Icon),
  check2: hi(CheckmarkCircle02Icon),
  info: hi(InformationCircleIcon),
  sparkle: hi(SparklesIcon),
  download: hi(Download04Icon),
  paperclip: hi(Attachment01Icon),
  image: hi(Image01Icon),
  comment: hi(Comment01Icon),
  stopwatch: hi(StopWatchIcon),
  clock: hi(Clock01Icon),
  play: hi(PlayIcon, { fill: 'currentColor' }),
  stop: hi(StopIcon, { fill: 'currentColor' }),
  reply: hi(ArrowTurnBackwardIcon),
  pin: hi(PinIcon),
  smile: hi(SmileIcon),
  smilePlus: hi(SmilePlusIcon),
  at: hi(AtIcon),
  quote: hi(LeftToRightBlockQuoteIcon),
  code: hi(SourceCodeIcon),
  highlight: hi(HighlighterIcon),
  table: hi(Table01Icon),
  divider: hi(SeparatorHorizontalIcon),
  codeBlock: hi(CodeSquareIcon),
  arrowsUpDown: hi(ArrowDataTransferVerticalIcon),
  checkCircle: hi(CheckmarkCircle02Icon),
  userCircle: hi(UserCircleIcon),
  numbered: hi(LeftToRightListNumberIcon),
};

// Brand mark: the Baybayin letter ᜃ (ka) inside a box (public/svg/mark.svg). Below 44px the
// box uses the heavier small cut (mark-small.svg). One colour: --mark.
const MARK_BOX = 'M25.00 11.00 L95.00 11.00 L95.92 11.03 L96.83 11.12 L97.73 11.27 L98.62 11.48 L99.50 11.74 L100.36 12.07 L101.19 12.44 L102.00 12.88 L102.78 13.36 L103.52 13.89 L104.23 14.47 L104.90 15.10 L105.53 15.77 L106.11 16.48 L106.64 17.22 L107.12 18.00 L107.56 18.81 L107.93 19.64 L108.26 20.50 L108.52 21.38 L108.73 22.27 L108.88 23.17 L108.97 24.08 L109.00 25.00 L109.00 95.00 L108.97 95.92 L108.88 96.83 L108.73 97.73 L108.52 98.62 L108.26 99.50 L107.93 100.36 L107.56 101.19 L107.12 102.00 L106.64 102.78 L106.11 103.52 L105.53 104.23 L104.90 104.90 L104.23 105.53 L103.52 106.11 L102.78 106.64 L102.00 107.12 L101.19 107.56 L100.36 107.93 L99.50 108.26 L98.62 108.52 L97.73 108.73 L96.83 108.88 L95.92 108.97 L95.00 109.00 L25.00 109.00 L24.08 108.97 L23.17 108.88 L22.27 108.73 L21.38 108.52 L20.50 108.26 L19.64 107.93 L18.81 107.56 L18.00 107.12 L17.22 106.64 L16.48 106.11 L15.77 105.53 L15.10 104.90 L14.47 104.23 L13.89 103.52 L13.36 102.78 L12.88 102.00 L12.44 101.19 L12.07 100.36 L11.74 99.50 L11.48 98.62 L11.27 97.73 L11.12 96.83 L11.03 95.92 L11.00 95.00 L11.00 25.00 L11.03 24.08 L11.12 23.17 L11.27 22.27 L11.48 21.38 L11.74 20.50 L12.07 19.64 L12.44 18.81 L12.88 18.00 L13.36 17.22 L13.89 16.48 L14.47 15.77 L15.10 15.10 L15.77 14.47 L16.48 13.89 L17.22 13.36 L18.00 12.88 L18.81 12.44 L19.64 12.07 L20.50 11.74 L21.38 11.48 L22.27 11.27 L23.17 11.12 L24.08 11.03 Z M95.26 21.01 L95.00 21.00 L25.00 21.00 L24.74 21.01 L24.48 21.03 L24.22 21.08 L23.96 21.14 L23.71 21.21 L23.47 21.30 L23.23 21.41 L23.00 21.54 L22.78 21.67 L22.56 21.83 L22.36 21.99 L22.17 22.17 L21.99 22.36 L21.83 22.56 L21.67 22.78 L21.54 23.00 L21.41 23.23 L21.30 23.47 L21.21 23.71 L21.14 23.96 L21.08 24.22 L21.03 24.48 L21.01 24.74 L21.00 25.00 L21.00 95.00 L21.01 95.26 L21.03 95.52 L21.08 95.78 L21.14 96.04 L21.21 96.29 L21.30 96.53 L21.41 96.77 L21.54 97.00 L21.67 97.22 L21.83 97.44 L21.99 97.64 L22.17 97.83 L22.36 98.01 L22.56 98.17 L22.78 98.33 L23.00 98.46 L23.23 98.59 L23.47 98.70 L23.71 98.79 L23.96 98.86 L24.22 98.92 L24.48 98.97 L24.74 98.99 L25.00 99.00 L95.00 99.00 L95.26 98.99 L95.52 98.97 L95.78 98.92 L96.04 98.86 L96.29 98.79 L96.53 98.70 L96.77 98.59 L97.00 98.46 L97.22 98.33 L97.44 98.17 L97.64 98.01 L97.83 97.83 L98.01 97.64 L98.17 97.44 L98.33 97.22 L98.46 97.00 L98.59 96.77 L98.70 96.53 L98.79 96.29 L98.86 96.04 L98.92 95.78 L98.97 95.52 L98.99 95.26 L99.00 95.00 L99.00 25.00 L98.99 24.74 L98.97 24.48 L98.92 24.22 L98.86 23.96 L98.79 23.71 L98.70 23.47 L98.59 23.23 L98.46 23.00 L98.33 22.78 L98.17 22.56 L98.01 22.36 L97.83 22.17 L97.64 21.99 L97.44 21.83 L97.22 21.67 L97.00 21.54 L96.77 21.41 L96.53 21.30 L96.29 21.21 L96.04 21.14 L95.78 21.08 L95.52 21.03 Z';
const MARK_BOX_SMALL = 'M25.00 9.00 L95.00 9.00 L96.05 9.03 L97.09 9.14 L98.12 9.31 L99.14 9.55 L100.14 9.85 L101.12 10.22 L102.08 10.65 L103.00 11.14 L103.89 11.70 L104.74 12.31 L105.55 12.97 L106.31 13.69 L107.03 14.45 L107.69 15.26 L108.30 16.11 L108.86 17.00 L109.35 17.92 L109.78 18.88 L110.15 19.86 L110.45 20.86 L110.69 21.88 L110.86 22.91 L110.97 23.95 L111.00 25.00 L111.00 95.00 L110.97 96.05 L110.86 97.09 L110.69 98.12 L110.45 99.14 L110.15 100.14 L109.78 101.12 L109.35 102.08 L108.86 103.00 L108.30 103.89 L107.69 104.74 L107.03 105.55 L106.31 106.31 L105.55 107.03 L104.74 107.69 L103.89 108.30 L103.00 108.86 L102.08 109.35 L101.12 109.78 L100.14 110.15 L99.14 110.45 L98.12 110.69 L97.09 110.86 L96.05 110.97 L95.00 111.00 L25.00 111.00 L23.95 110.97 L22.91 110.86 L21.88 110.69 L20.86 110.45 L19.86 110.15 L18.88 109.78 L17.92 109.35 L17.00 108.86 L16.11 108.30 L15.26 107.69 L14.45 107.03 L13.69 106.31 L12.97 105.55 L12.31 104.74 L11.70 103.89 L11.14 103.00 L10.65 102.08 L10.22 101.12 L9.85 100.14 L9.55 99.14 L9.31 98.12 L9.14 97.09 L9.03 96.05 L9.00 95.00 L9.00 25.00 L9.03 23.95 L9.14 22.91 L9.31 21.88 L9.55 20.86 L9.85 19.86 L10.22 18.88 L10.65 17.92 L11.14 17.00 L11.70 16.11 L12.31 15.26 L12.97 14.45 L13.69 13.69 L14.45 12.97 L15.26 12.31 L16.11 11.70 L17.00 11.14 L17.92 10.65 L18.88 10.22 L19.86 9.85 L20.86 9.55 L21.88 9.31 L22.91 9.14 L23.95 9.03 Z M95.13 23.00 L95.00 23.00 L25.00 23.00 L24.87 23.00 L24.74 23.02 L24.61 23.04 L24.48 23.07 L24.36 23.11 L24.23 23.15 L24.12 23.21 L24.00 23.27 L23.89 23.34 L23.78 23.41 L23.68 23.50 L23.59 23.59 L23.50 23.68 L23.41 23.78 L23.34 23.89 L23.27 24.00 L23.21 24.12 L23.15 24.23 L23.11 24.36 L23.07 24.48 L23.04 24.61 L23.02 24.74 L23.00 24.87 L23.00 25.00 L23.00 95.00 L23.00 95.13 L23.02 95.26 L23.04 95.39 L23.07 95.52 L23.11 95.64 L23.15 95.77 L23.21 95.88 L23.27 96.00 L23.34 96.11 L23.41 96.22 L23.50 96.32 L23.59 96.41 L23.68 96.50 L23.78 96.59 L23.89 96.66 L24.00 96.73 L24.12 96.79 L24.23 96.85 L24.36 96.89 L24.48 96.93 L24.61 96.96 L24.74 96.98 L24.87 97.00 L25.00 97.00 L95.00 97.00 L95.13 97.00 L95.26 96.98 L95.39 96.96 L95.52 96.93 L95.64 96.89 L95.77 96.85 L95.88 96.79 L96.00 96.73 L96.11 96.66 L96.22 96.59 L96.32 96.50 L96.41 96.41 L96.50 96.32 L96.59 96.22 L96.66 96.11 L96.73 96.00 L96.79 95.88 L96.85 95.77 L96.89 95.64 L96.93 95.52 L96.96 95.39 L96.98 95.26 L97.00 95.13 L97.00 95.00 L97.00 25.00 L97.00 24.87 L96.98 24.74 L96.96 24.61 L96.93 24.48 L96.89 24.36 L96.85 24.23 L96.79 24.12 L96.73 24.00 L96.66 23.89 L96.59 23.78 L96.50 23.68 L96.41 23.59 L96.32 23.50 L96.22 23.41 L96.11 23.34 L96.00 23.27 L95.88 23.21 L95.77 23.15 L95.64 23.11 L95.52 23.07 L95.39 23.04 L95.26 23.02 Z';
const MARK_KA = 'M33.36 55.14 L33.28 55.08 L33.03 54.89 L32.82 54.72 L32.62 54.54 L32.44 54.34 L32.26 54.13 L32.11 53.91 L31.96 53.69 L31.83 53.45 L31.72 53.20 L31.63 52.95 L31.55 52.69 L31.48 52.43 L31.44 52.16 L31.41 51.90 L31.40 51.63 L31.41 51.36 L31.43 51.09 L31.48 50.82 L31.54 50.56 L31.61 50.30 L31.71 50.05 L31.82 49.80 L31.94 49.56 L32.09 49.33 L32.24 49.11 L32.41 48.90 L32.60 48.70 L32.79 48.52 L33.00 48.35 L33.22 48.19 L33.45 48.04 L33.69 47.92 L33.93 47.80 L34.18 47.71 L34.44 47.63 L34.70 47.57 L34.97 47.52 L35.24 47.49 L35.51 47.48 L35.78 47.49 L36.05 47.52 L36.31 47.56 L36.58 47.62 L36.83 47.70 L37.09 47.79 L37.33 47.90 L37.57 48.03 L37.80 48.17 L38.02 48.32 L38.23 48.48 L38.39 48.60 L38.56 48.71 L38.73 48.82 L38.90 48.93 L39.08 49.03 L39.26 49.12 L39.44 49.22 L39.62 49.30 L39.81 49.38 L40.00 49.46 L40.19 49.53 L40.38 49.60 L40.57 49.66 L40.77 49.72 L40.96 49.77 L41.16 49.82 L41.36 49.86 L41.56 49.89 L41.76 49.93 L41.96 49.95 L42.16 49.97 L42.37 49.99 L42.57 50.00 L42.77 50.00 L42.98 50.00 L43.18 49.99 L43.38 49.98 L43.58 49.96 L43.79 49.94 L43.99 49.92 L44.19 49.88 L44.39 49.84 L44.58 49.80 L44.78 49.75 L44.98 49.70 L45.17 49.64 L45.36 49.58 L45.56 49.51 L45.77 49.43 L71.16 39.16 L71.21 39.13 L71.50 39.02 L71.61 38.98 L71.90 38.88 L72.00 38.84 L72.30 38.75 L72.40 38.71 L72.70 38.62 L72.80 38.59 L73.10 38.51 L73.21 38.49 L73.51 38.41 L73.61 38.39 L73.92 38.32 L74.02 38.30 L74.33 38.24 L74.43 38.22 L74.74 38.17 L74.85 38.16 L75.16 38.12 L75.26 38.10 L75.57 38.07 L75.68 38.06 L75.99 38.03 L76.10 38.02 L76.41 38.01 L76.52 38.00 L76.83 37.99 L76.93 37.99 L77.25 37.99 L77.35 37.99 L77.66 38.00 L77.77 38.00 L78.08 38.02 L78.19 38.02 L78.50 38.05 L78.61 38.05 L78.92 38.09 L79.03 38.10 L79.33 38.14 L79.44 38.15 L79.75 38.20 L79.85 38.22 L80.16 38.27 L80.27 38.29 L80.57 38.36 L80.68 38.38 L80.98 38.45 L81.08 38.48 L81.39 38.56 L81.49 38.59 L81.79 38.67 L81.89 38.70 L82.19 38.80 L82.29 38.83 L82.58 38.94 L82.68 38.97 L82.98 39.08 L83.08 39.12 L83.36 39.24 L83.46 39.28 L83.75 39.41 L83.85 39.45 L84.13 39.59 L84.22 39.63 L84.50 39.77 L84.60 39.82 L84.87 39.97 L84.97 40.02 L85.24 40.18 L85.33 40.23 L85.60 40.39 L85.69 40.45 L85.95 40.62 L86.04 40.68 L86.30 40.85 L86.38 40.91 L86.64 41.10 L86.72 41.16 L86.97 41.35 L87.18 41.52 L87.38 41.70 L87.56 41.90 L87.74 42.11 L87.89 42.33 L88.04 42.55 L88.17 42.79 L88.28 43.04 L88.37 43.29 L88.45 43.55 L88.52 43.81 L88.56 44.08 L88.59 44.34 L88.60 44.61 L88.59 44.88 L88.57 45.15 L88.52 45.42 L88.46 45.68 L88.39 45.94 L88.29 46.19 L88.18 46.44 L88.06 46.68 L87.91 46.91 L87.76 47.13 L87.59 47.34 L87.40 47.54 L87.21 47.72 L87.00 47.89 L86.78 48.05 L86.55 48.20 L86.31 48.32 L86.07 48.44 L85.82 48.53 L85.56 48.61 L85.30 48.67 L85.03 48.72 L84.76 48.75 L84.49 48.76 L84.22 48.75 L83.95 48.72 L83.69 48.68 L83.42 48.62 L83.17 48.54 L82.91 48.45 L82.67 48.34 L82.43 48.21 L82.20 48.07 L81.98 47.92 L81.77 47.76 L81.61 47.64 L81.44 47.53 L81.27 47.42 L81.10 47.31 L80.92 47.21 L80.74 47.12 L80.56 47.02 L80.38 46.94 L80.19 46.86 L80.00 46.78 L79.81 46.71 L79.62 46.64 L79.43 46.58 L79.23 46.52 L79.04 46.47 L78.84 46.42 L78.64 46.38 L78.44 46.35 L78.24 46.31 L78.04 46.29 L77.84 46.27 L77.63 46.25 L77.43 46.24 L77.23 46.24 L77.02 46.24 L76.82 46.25 L76.62 46.26 L76.42 46.28 L76.21 46.30 L76.01 46.32 L75.81 46.36 L75.61 46.40 L75.42 46.44 L75.22 46.49 L75.02 46.54 L74.83 46.60 L74.64 46.66 L74.44 46.73 L74.23 46.81 L65.44 50.37 L65.44 65.23 L71.16 62.92 L71.21 62.89 L71.50 62.78 L71.61 62.74 L71.90 62.64 L72.00 62.60 L72.30 62.51 L72.40 62.47 L72.70 62.38 L72.80 62.35 L73.10 62.27 L73.21 62.25 L73.51 62.17 L73.61 62.15 L73.92 62.08 L74.02 62.06 L74.33 62.00 L74.43 61.98 L74.74 61.93 L74.85 61.92 L75.16 61.88 L75.26 61.86 L75.57 61.83 L75.68 61.82 L75.99 61.79 L76.10 61.78 L76.41 61.77 L76.52 61.76 L76.83 61.75 L76.93 61.75 L77.25 61.75 L77.35 61.75 L77.66 61.76 L77.77 61.76 L78.08 61.78 L78.19 61.78 L78.50 61.81 L78.61 61.81 L78.92 61.85 L79.03 61.86 L79.33 61.90 L79.44 61.91 L79.75 61.96 L79.85 61.98 L80.16 62.03 L80.27 62.05 L80.57 62.12 L80.68 62.14 L80.98 62.21 L81.08 62.24 L81.39 62.32 L81.49 62.35 L81.79 62.43 L81.89 62.46 L82.19 62.56 L82.29 62.59 L82.58 62.70 L82.68 62.73 L82.98 62.84 L83.08 62.88 L83.36 63.00 L83.46 63.04 L83.75 63.17 L83.85 63.21 L84.13 63.35 L84.22 63.39 L84.50 63.53 L84.60 63.58 L84.87 63.73 L84.97 63.78 L85.24 63.94 L85.33 63.99 L85.60 64.15 L85.69 64.21 L85.95 64.38 L86.04 64.44 L86.30 64.61 L86.38 64.67 L86.64 64.86 L86.72 64.92 L86.97 65.11 L87.18 65.28 L87.38 65.46 L87.56 65.66 L87.74 65.87 L87.89 66.09 L88.04 66.31 L88.17 66.55 L88.28 66.80 L88.37 67.05 L88.45 67.31 L88.52 67.57 L88.56 67.84 L88.59 68.10 L88.60 68.37 L88.59 68.64 L88.57 68.91 L88.52 69.18 L88.46 69.44 L88.39 69.70 L88.29 69.95 L88.18 70.20 L88.06 70.44 L87.91 70.67 L87.76 70.89 L87.59 71.10 L87.40 71.30 L87.21 71.48 L87.00 71.65 L86.78 71.81 L86.55 71.96 L86.31 72.08 L86.07 72.20 L85.82 72.29 L85.56 72.37 L85.30 72.43 L85.03 72.48 L84.76 72.51 L84.49 72.52 L84.22 72.51 L83.95 72.48 L83.69 72.44 L83.42 72.38 L83.17 72.30 L82.91 72.21 L82.67 72.10 L82.43 71.97 L82.20 71.83 L81.98 71.68 L81.77 71.52 L81.61 71.40 L81.44 71.29 L81.27 71.18 L81.10 71.07 L80.92 70.97 L80.74 70.88 L80.56 70.78 L80.38 70.70 L80.19 70.62 L80.00 70.54 L79.81 70.47 L79.62 70.40 L79.43 70.34 L79.23 70.28 L79.04 70.23 L78.84 70.18 L78.64 70.14 L78.44 70.11 L78.24 70.07 L78.04 70.05 L77.84 70.03 L77.63 70.01 L77.43 70.00 L77.23 70.00 L77.02 70.00 L76.82 70.01 L76.62 70.02 L76.42 70.04 L76.21 70.06 L76.01 70.08 L75.81 70.12 L75.61 70.16 L75.42 70.20 L75.22 70.25 L75.02 70.30 L74.83 70.36 L74.64 70.42 L74.44 70.49 L74.23 70.57 L63.02 75.11 L62.90 75.16 L62.69 75.24 L48.84 80.84 L48.79 80.87 L48.50 80.98 L48.39 81.02 L48.10 81.12 L48.00 81.16 L47.70 81.25 L47.60 81.29 L47.30 81.38 L47.20 81.41 L46.90 81.49 L46.79 81.51 L46.49 81.59 L46.39 81.61 L46.08 81.68 L45.98 81.70 L45.67 81.76 L45.57 81.78 L45.26 81.83 L45.15 81.84 L44.84 81.88 L44.74 81.90 L44.43 81.93 L44.32 81.94 L44.01 81.97 L43.90 81.98 L43.59 81.99 L43.48 82.00 L43.17 82.01 L43.07 82.01 L42.75 82.01 L42.65 82.01 L42.34 82.00 L42.23 82.00 L41.92 81.98 L41.81 81.98 L41.50 81.95 L41.39 81.95 L41.08 81.91 L40.97 81.90 L40.67 81.86 L40.56 81.85 L40.25 81.80 L40.15 81.78 L39.84 81.73 L39.73 81.71 L39.43 81.64 L39.32 81.62 L39.02 81.55 L38.92 81.52 L38.61 81.44 L38.51 81.41 L38.21 81.33 L38.11 81.30 L37.81 81.20 L37.71 81.17 L37.42 81.06 L37.32 81.03 L37.02 80.92 L36.92 80.88 L36.64 80.76 L36.54 80.72 L36.25 80.59 L36.15 80.55 L35.87 80.41 L35.78 80.37 L35.50 80.23 L35.40 80.18 L35.13 80.03 L35.03 79.98 L34.76 79.82 L34.67 79.77 L34.40 79.61 L34.31 79.55 L34.05 79.38 L33.96 79.32 L33.70 79.15 L33.62 79.09 L33.36 78.90 L33.28 78.84 L33.03 78.65 L32.82 78.48 L32.62 78.30 L32.44 78.10 L32.26 77.89 L32.11 77.67 L31.96 77.45 L31.83 77.21 L31.72 76.96 L31.63 76.71 L31.55 76.45 L31.48 76.19 L31.44 75.92 L31.41 75.66 L31.40 75.39 L31.41 75.12 L31.43 74.85 L31.48 74.58 L31.54 74.32 L31.61 74.06 L31.71 73.81 L31.82 73.56 L31.94 73.32 L32.09 73.09 L32.24 72.87 L32.41 72.66 L32.60 72.46 L32.79 72.28 L33.00 72.11 L33.22 71.95 L33.45 71.80 L33.69 71.68 L33.93 71.56 L34.18 71.47 L34.44 71.39 L34.70 71.33 L34.97 71.28 L35.24 71.25 L35.51 71.24 L35.78 71.25 L36.05 71.28 L36.31 71.32 L36.58 71.38 L36.83 71.46 L37.09 71.55 L37.33 71.66 L37.57 71.79 L37.80 71.93 L38.02 72.08 L38.23 72.24 L38.39 72.36 L38.56 72.47 L38.73 72.58 L38.90 72.69 L39.08 72.79 L39.26 72.88 L39.44 72.98 L39.62 73.06 L39.81 73.14 L40.00 73.22 L40.19 73.29 L40.38 73.36 L40.57 73.42 L40.77 73.48 L40.96 73.53 L41.16 73.58 L41.36 73.62 L41.56 73.65 L41.76 73.69 L41.96 73.71 L42.16 73.73 L42.37 73.75 L42.57 73.76 L42.77 73.76 L42.98 73.76 L43.18 73.75 L43.38 73.74 L43.58 73.72 L43.79 73.70 L43.99 73.68 L44.19 73.64 L44.39 73.60 L44.58 73.56 L44.78 73.51 L44.98 73.46 L45.17 73.40 L45.36 73.34 L45.56 73.27 L45.77 73.19 L57.20 68.56 L57.20 53.70 L48.84 57.08 L48.79 57.11 L48.50 57.22 L48.39 57.26 L48.10 57.36 L48.00 57.40 L47.70 57.49 L47.60 57.53 L47.30 57.62 L47.20 57.65 L46.90 57.73 L46.79 57.75 L46.49 57.83 L46.39 57.85 L46.08 57.92 L45.98 57.94 L45.67 58.00 L45.57 58.02 L45.26 58.07 L45.15 58.08 L44.84 58.12 L44.74 58.14 L44.43 58.17 L44.32 58.18 L44.01 58.21 L43.90 58.22 L43.59 58.23 L43.48 58.24 L43.17 58.25 L43.07 58.25 L42.75 58.25 L42.65 58.25 L42.34 58.24 L42.23 58.24 L41.92 58.22 L41.81 58.22 L41.50 58.19 L41.39 58.19 L41.08 58.15 L40.97 58.14 L40.67 58.10 L40.56 58.09 L40.25 58.04 L40.15 58.02 L39.84 57.97 L39.73 57.95 L39.43 57.88 L39.32 57.86 L39.02 57.79 L38.92 57.76 L38.61 57.68 L38.51 57.65 L38.21 57.57 L38.11 57.54 L37.81 57.44 L37.71 57.41 L37.42 57.30 L37.32 57.27 L37.02 57.16 L36.92 57.12 L36.64 57.00 L36.54 56.96 L36.25 56.83 L36.15 56.79 L35.87 56.65 L35.78 56.61 L35.50 56.47 L35.40 56.42 L35.13 56.27 L35.03 56.22 L34.76 56.06 L34.67 56.01 L34.40 55.85 L34.31 55.79 L34.05 55.62 L33.96 55.56 L33.70 55.39 L33.62 55.33 Z';
const MARK_KA_SMALL = 'M31.66 56.24 L31.54 56.15 L31.29 55.95 L30.99 55.72 L30.72 55.46 L30.46 55.18 L30.21 54.89 L29.99 54.59 L29.79 54.27 L29.61 53.93 L29.45 53.59 L29.32 53.24 L29.21 52.87 L29.12 52.51 L29.06 52.13 L29.02 51.76 L29.00 51.38 L29.02 51.00 L29.05 50.62 L29.11 50.25 L29.19 49.88 L29.30 49.52 L29.43 49.16 L29.59 48.82 L29.77 48.49 L29.96 48.16 L30.18 47.85 L30.42 47.56 L30.68 47.28 L30.95 47.02 L31.25 46.78 L31.55 46.56 L31.87 46.36 L32.21 46.18 L32.55 46.02 L32.90 45.89 L33.26 45.78 L33.63 45.69 L34.00 45.63 L34.38 45.59 L34.76 45.57 L35.14 45.58 L35.51 45.62 L35.89 45.68 L36.26 45.76 L36.62 45.87 L36.97 46.00 L37.32 46.16 L37.65 46.34 L37.97 46.53 L38.28 46.75 L38.48 46.90 L38.61 47.00 L38.75 47.09 L38.90 47.19 L39.04 47.27 L39.19 47.36 L39.34 47.44 L39.49 47.51 L39.64 47.59 L39.80 47.65 L39.95 47.72 L40.11 47.78 L40.27 47.83 L40.43 47.89 L40.59 47.93 L40.76 47.98 L40.92 48.01 L41.09 48.05 L41.25 48.08 L41.42 48.10 L41.59 48.13 L41.76 48.14 L41.93 48.16 L42.09 48.16 L42.26 48.17 L42.43 48.17 L42.60 48.16 L42.77 48.15 L42.94 48.14 L43.11 48.12 L43.27 48.10 L43.44 48.07 L43.61 48.04 L43.77 48.00 L43.94 47.96 L44.10 47.92 L44.26 47.87 L44.42 47.82 L44.58 47.76 L44.77 47.68 L70.93 37.11 L71.00 37.08 L71.30 36.96 L71.44 36.91 L71.74 36.80 L71.88 36.75 L72.19 36.65 L72.33 36.60 L72.64 36.51 L72.79 36.47 L73.10 36.39 L73.24 36.35 L73.55 36.27 L73.70 36.24 L74.01 36.17 L74.16 36.14 L74.48 36.08 L74.63 36.05 L74.94 36.00 L75.09 35.98 L75.41 35.94 L75.56 35.92 L75.88 35.88 L76.03 35.87 L76.35 35.84 L76.50 35.83 L76.82 35.81 L76.97 35.81 L77.29 35.80 L77.44 35.79 L77.76 35.79 L77.91 35.79 L78.23 35.80 L78.38 35.81 L78.70 35.82 L78.86 35.83 L79.18 35.85 L79.33 35.87 L79.64 35.90 L79.80 35.92 L80.11 35.96 L80.26 35.98 L80.58 36.03 L80.73 36.05 L81.04 36.11 L81.19 36.14 L81.51 36.20 L81.65 36.24 L81.97 36.31 L82.11 36.35 L82.42 36.43 L82.57 36.47 L82.88 36.56 L83.02 36.60 L83.33 36.70 L83.47 36.75 L83.77 36.85 L83.91 36.91 L84.21 37.02 L84.35 37.07 L84.65 37.20 L84.79 37.25 L85.08 37.38 L85.22 37.45 L85.51 37.58 L85.65 37.65 L85.93 37.79 L86.07 37.86 L86.35 38.02 L86.48 38.09 L86.76 38.25 L86.89 38.32 L87.16 38.49 L87.29 38.57 L87.56 38.74 L87.69 38.83 L87.95 39.01 L88.08 39.09 L88.34 39.28 L88.46 39.37 L88.71 39.57 L89.01 39.80 L89.28 40.06 L89.54 40.34 L89.79 40.63 L90.01 40.93 L90.21 41.25 L90.39 41.59 L90.55 41.93 L90.68 42.28 L90.79 42.65 L90.88 43.01 L90.94 43.39 L90.98 43.76 L91.00 44.14 L90.98 44.52 L90.95 44.90 L90.89 45.27 L90.81 45.64 L90.70 46.00 L90.57 46.36 L90.41 46.70 L90.23 47.03 L90.04 47.36 L89.82 47.67 L89.58 47.96 L89.32 48.24 L89.05 48.50 L88.75 48.74 L88.45 48.96 L88.13 49.16 L87.79 49.34 L87.45 49.50 L87.10 49.63 L86.74 49.74 L86.37 49.83 L86.00 49.89 L85.62 49.93 L85.24 49.95 L84.86 49.94 L84.49 49.90 L84.11 49.84 L83.74 49.76 L83.38 49.65 L83.03 49.52 L82.68 49.36 L82.35 49.18 L82.03 48.99 L81.72 48.77 L81.52 48.62 L81.39 48.52 L81.25 48.43 L81.10 48.33 L80.96 48.25 L80.81 48.16 L80.66 48.08 L80.51 48.01 L80.36 47.93 L80.20 47.87 L80.05 47.80 L79.89 47.74 L79.73 47.69 L79.57 47.63 L79.41 47.59 L79.24 47.54 L79.08 47.51 L78.91 47.47 L78.75 47.44 L78.58 47.42 L78.41 47.39 L78.24 47.38 L78.07 47.36 L77.91 47.36 L77.74 47.35 L77.57 47.35 L77.40 47.36 L77.23 47.37 L77.06 47.38 L76.89 47.40 L76.73 47.42 L76.56 47.45 L76.39 47.48 L76.23 47.52 L76.06 47.56 L75.90 47.60 L75.74 47.65 L75.58 47.70 L75.42 47.76 L75.23 47.84 L67.14 51.11 L67.14 63.12 L70.93 61.59 L71.00 61.56 L71.30 61.44 L71.44 61.39 L71.74 61.28 L71.88 61.23 L72.19 61.13 L72.33 61.08 L72.64 60.99 L72.79 60.95 L73.10 60.87 L73.24 60.83 L73.55 60.75 L73.70 60.72 L74.01 60.65 L74.16 60.62 L74.48 60.56 L74.63 60.53 L74.94 60.48 L75.09 60.46 L75.41 60.42 L75.56 60.40 L75.88 60.36 L76.03 60.35 L76.35 60.32 L76.50 60.31 L76.82 60.29 L76.97 60.29 L77.29 60.28 L77.44 60.27 L77.76 60.27 L77.91 60.27 L78.23 60.28 L78.38 60.29 L78.70 60.30 L78.86 60.31 L79.18 60.33 L79.33 60.35 L79.64 60.38 L79.80 60.40 L80.11 60.44 L80.26 60.46 L80.58 60.51 L80.73 60.53 L81.04 60.59 L81.19 60.62 L81.51 60.68 L81.65 60.72 L81.97 60.79 L82.11 60.83 L82.42 60.91 L82.57 60.95 L82.88 61.04 L83.02 61.08 L83.33 61.18 L83.47 61.23 L83.77 61.33 L83.91 61.39 L84.21 61.50 L84.35 61.55 L84.65 61.68 L84.79 61.73 L85.08 61.86 L85.22 61.93 L85.51 62.06 L85.65 62.13 L85.93 62.27 L86.07 62.34 L86.35 62.50 L86.48 62.57 L86.76 62.73 L86.89 62.80 L87.16 62.97 L87.29 63.05 L87.56 63.22 L87.69 63.31 L87.95 63.49 L88.08 63.57 L88.34 63.76 L88.46 63.85 L88.71 64.05 L89.01 64.28 L89.28 64.54 L89.54 64.82 L89.79 65.11 L90.01 65.41 L90.21 65.73 L90.39 66.07 L90.55 66.41 L90.68 66.76 L90.79 67.13 L90.88 67.49 L90.94 67.87 L90.98 68.24 L91.00 68.62 L90.98 69.00 L90.95 69.38 L90.89 69.75 L90.81 70.12 L90.70 70.48 L90.57 70.84 L90.41 71.18 L90.23 71.51 L90.04 71.84 L89.82 72.15 L89.58 72.44 L89.32 72.72 L89.05 72.98 L88.75 73.22 L88.45 73.44 L88.13 73.64 L87.79 73.82 L87.45 73.98 L87.10 74.11 L86.74 74.22 L86.37 74.31 L86.00 74.37 L85.62 74.41 L85.24 74.43 L84.86 74.42 L84.49 74.38 L84.11 74.32 L83.74 74.24 L83.38 74.13 L83.03 74.00 L82.68 73.84 L82.35 73.66 L82.03 73.47 L81.72 73.25 L81.52 73.10 L81.39 73.00 L81.25 72.91 L81.10 72.81 L80.96 72.73 L80.81 72.64 L80.66 72.56 L80.51 72.49 L80.36 72.41 L80.20 72.35 L80.05 72.28 L79.89 72.22 L79.73 72.17 L79.57 72.11 L79.41 72.07 L79.24 72.02 L79.08 71.99 L78.91 71.95 L78.75 71.92 L78.58 71.90 L78.41 71.87 L78.24 71.86 L78.07 71.84 L77.91 71.84 L77.74 71.83 L77.57 71.83 L77.40 71.84 L77.23 71.85 L77.06 71.86 L76.89 71.88 L76.73 71.90 L76.56 71.93 L76.39 71.96 L76.23 72.00 L76.06 72.04 L75.90 72.08 L75.74 72.13 L75.58 72.18 L75.42 72.24 L75.23 72.32 L63.69 76.98 L63.57 77.04 L63.36 77.11 L49.07 82.89 L49.00 82.92 L48.70 83.04 L48.56 83.09 L48.26 83.20 L48.12 83.25 L47.81 83.35 L47.67 83.40 L47.36 83.49 L47.21 83.53 L46.90 83.61 L46.76 83.65 L46.45 83.73 L46.30 83.76 L45.99 83.83 L45.84 83.86 L45.52 83.92 L45.37 83.95 L45.06 84.00 L44.91 84.02 L44.59 84.06 L44.44 84.08 L44.12 84.12 L43.97 84.13 L43.65 84.16 L43.50 84.17 L43.18 84.19 L43.03 84.19 L42.71 84.20 L42.56 84.21 L42.24 84.21 L42.09 84.21 L41.77 84.20 L41.62 84.19 L41.30 84.18 L41.14 84.17 L40.82 84.15 L40.67 84.13 L40.36 84.10 L40.20 84.08 L39.89 84.04 L39.74 84.02 L39.42 83.97 L39.27 83.95 L38.96 83.89 L38.81 83.86 L38.49 83.80 L38.35 83.76 L38.03 83.69 L37.89 83.65 L37.58 83.57 L37.43 83.53 L37.12 83.44 L36.98 83.40 L36.67 83.30 L36.53 83.25 L36.23 83.15 L36.09 83.09 L35.79 82.98 L35.65 82.93 L35.35 82.80 L35.21 82.75 L34.92 82.62 L34.78 82.55 L34.49 82.42 L34.35 82.35 L34.07 82.21 L33.93 82.14 L33.65 81.98 L33.52 81.91 L33.24 81.75 L33.11 81.68 L32.84 81.51 L32.71 81.43 L32.44 81.26 L32.31 81.17 L32.05 80.99 L31.92 80.91 L31.66 80.72 L31.54 80.63 L31.29 80.43 L30.99 80.20 L30.72 79.94 L30.46 79.66 L30.21 79.37 L29.99 79.07 L29.79 78.75 L29.61 78.41 L29.45 78.07 L29.32 77.72 L29.21 77.35 L29.12 76.99 L29.06 76.61 L29.02 76.24 L29.00 75.86 L29.02 75.48 L29.05 75.10 L29.11 74.73 L29.19 74.36 L29.30 74.00 L29.43 73.64 L29.59 73.30 L29.77 72.97 L29.96 72.64 L30.18 72.33 L30.42 72.04 L30.68 71.76 L30.95 71.50 L31.25 71.26 L31.55 71.04 L31.87 70.84 L32.21 70.66 L32.55 70.50 L32.90 70.37 L33.26 70.26 L33.63 70.17 L34.00 70.11 L34.38 70.07 L34.76 70.05 L35.14 70.06 L35.51 70.10 L35.89 70.16 L36.26 70.24 L36.62 70.35 L36.97 70.48 L37.32 70.64 L37.65 70.82 L37.97 71.01 L38.28 71.23 L38.48 71.38 L38.61 71.48 L38.75 71.57 L38.90 71.67 L39.04 71.75 L39.19 71.84 L39.34 71.92 L39.49 71.99 L39.64 72.07 L39.80 72.13 L39.95 72.20 L40.11 72.26 L40.27 72.31 L40.43 72.37 L40.59 72.41 L40.76 72.46 L40.92 72.49 L41.09 72.53 L41.25 72.56 L41.42 72.58 L41.59 72.61 L41.76 72.62 L41.93 72.64 L42.09 72.64 L42.26 72.65 L42.43 72.65 L42.60 72.64 L42.77 72.63 L42.94 72.62 L43.11 72.60 L43.27 72.58 L43.44 72.55 L43.61 72.52 L43.77 72.48 L43.94 72.44 L44.10 72.40 L44.26 72.35 L44.42 72.30 L44.58 72.24 L44.77 72.16 L55.58 67.79 L55.58 55.78 L49.07 58.41 L49.00 58.44 L48.70 58.56 L48.56 58.61 L48.26 58.72 L48.12 58.77 L47.81 58.87 L47.67 58.92 L47.36 59.01 L47.21 59.05 L46.90 59.13 L46.76 59.17 L46.45 59.25 L46.30 59.28 L45.99 59.35 L45.84 59.38 L45.52 59.44 L45.37 59.47 L45.06 59.52 L44.91 59.54 L44.59 59.58 L44.44 59.60 L44.12 59.64 L43.97 59.65 L43.65 59.68 L43.50 59.69 L43.18 59.71 L43.03 59.71 L42.71 59.72 L42.56 59.73 L42.24 59.73 L42.09 59.73 L41.77 59.72 L41.62 59.71 L41.30 59.70 L41.14 59.69 L40.82 59.67 L40.67 59.65 L40.36 59.62 L40.20 59.60 L39.89 59.56 L39.74 59.54 L39.42 59.49 L39.27 59.47 L38.96 59.41 L38.81 59.38 L38.49 59.32 L38.35 59.28 L38.03 59.21 L37.89 59.17 L37.58 59.09 L37.43 59.05 L37.12 58.96 L36.98 58.92 L36.67 58.82 L36.53 58.77 L36.23 58.67 L36.09 58.61 L35.79 58.50 L35.65 58.45 L35.35 58.32 L35.21 58.27 L34.92 58.14 L34.78 58.07 L34.49 57.94 L34.35 57.87 L34.07 57.73 L33.93 57.66 L33.65 57.50 L33.52 57.43 L33.24 57.27 L33.11 57.20 L32.84 57.03 L32.71 56.95 L32.44 56.78 L32.31 56.69 L32.05 56.51 L31.92 56.43 Z';
const WORDMARK = 'M3.30 0.00V-45.42H12.30V-16.32L8.94 -17.40L23.40 -32.76H34.50L22.62 -19.56L34.44 0.00H24.24L14.34 -16.62L19.56 -17.94L9.54 -7.02L12.30 -12.24V0.00ZM47.40 0.72Q43.86 0.72 41.28 -0.42Q38.70 -1.56 37.32 -3.69Q35.94 -5.82 35.94 -8.76Q35.94 -11.52 37.20 -13.65Q38.46 -15.78 41.07 -17.22Q43.68 -18.66 47.58 -19.26L57.60 -20.88V-14.28L49.20 -12.78Q47.28 -12.42 46.26 -11.55Q45.24 -10.68 45.24 -9.06Q45.24 -7.56 46.38 -6.72Q47.52 -5.88 49.20 -5.88Q51.42 -5.88 53.10 -6.84Q54.78 -7.80 55.71 -9.45Q56.64 -11.10 56.64 -13.08V-21.60Q56.64 -23.46 55.17 -24.72Q53.70 -25.98 51.18 -25.98Q48.78 -25.98 46.95 -24.66Q45.12 -23.34 44.28 -21.18L37.08 -24.60Q38.04 -27.36 40.14 -29.34Q42.24 -31.32 45.18 -32.40Q48.12 -33.48 51.60 -33.48Q55.74 -33.48 58.92 -31.98Q62.10 -30.48 63.87 -27.81Q65.64 -25.14 65.64 -21.60V0.00H57.24V-5.28L59.28 -5.64Q57.84 -3.48 56.10 -2.07Q54.36 -0.66 52.20 0.03Q50.04 0.72 47.40 0.72ZM71.04 0.00V-45.42H80.04V-26.28L78.96 -27.72Q80.10 -30.66 82.65 -32.07Q85.20 -33.48 88.62 -33.48Q92.34 -33.48 95.13 -31.92Q97.92 -30.36 99.48 -27.57Q101.04 -24.78 101.04 -21.06V0.00H92.04V-19.14Q92.04 -21.06 91.29 -22.44Q90.54 -23.82 89.19 -24.60Q87.84 -25.38 86.04 -25.38Q84.30 -25.38 82.92 -24.60Q81.54 -23.82 80.79 -22.44Q80.04 -21.06 80.04 -19.14V0.00ZM122.04 0.72Q117.18 0.72 113.19 -1.50Q109.20 -3.72 106.83 -7.59Q104.46 -11.46 104.46 -16.38Q104.46 -21.36 106.83 -25.20Q109.20 -29.04 113.19 -31.26Q117.18 -33.48 122.04 -33.48Q126.90 -33.48 130.86 -31.26Q134.82 -29.04 137.19 -25.20Q139.56 -21.36 139.56 -16.38Q139.56 -11.46 137.19 -7.59Q134.82 -3.72 130.86 -1.50Q126.90 0.72 122.04 0.72ZM122.04 -7.38Q124.50 -7.38 126.33 -8.52Q128.16 -9.66 129.21 -11.70Q130.26 -13.74 130.26 -16.38Q130.26 -19.02 129.21 -21.03Q128.16 -23.04 126.33 -24.21Q124.50 -25.38 122.04 -25.38Q119.58 -25.38 117.72 -24.21Q115.86 -23.04 114.81 -21.03Q113.76 -19.02 113.76 -16.38Q113.76 -13.74 114.81 -11.70Q115.86 -9.66 117.72 -8.52Q119.58 -7.38 122.04 -7.38ZM143.64 0.00V-32.76H152.04V-26.28L151.56 -27.72Q152.70 -30.66 155.25 -32.07Q157.80 -33.48 161.22 -33.48Q164.94 -33.48 167.73 -31.92Q170.52 -30.36 172.08 -27.57Q173.64 -24.78 173.64 -21.06V0.00H164.64V-19.14Q164.64 -21.06 163.89 -22.44Q163.14 -23.82 161.79 -24.60Q160.44 -25.38 158.64 -25.38Q156.90 -25.38 155.52 -24.60Q154.14 -23.82 153.39 -22.44Q152.64 -21.06 152.64 -19.14V0.00Z';

const MarkPaths = ({ small }) => (
  <>
    <path d={small ? MARK_BOX_SMALL : MARK_BOX} fill="var(--mark)" />
    <path d={small ? MARK_KA_SMALL : MARK_KA} fill="var(--mark)" />
  </>
);

export function Logo({ size = 26 }) {
  return (
    <svg className="logo" viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <MarkPaths small={size < 44} />
    </svg>
  );
}

// Mark and wordmark, as laid out in public/svg/logo-horizontal.svg.
export function Lockup({ height = 28 }) {
  return (
    <svg className="logo" viewBox="0 0 288.6 88" height={height} width={height * 288.6 / 88} role="img" aria-label="Kahon">
      <g transform="translate(-9.878 -9.878) scale(0.8980)"><MarkPaths small={height * 0.898 < 44} /></g>
      <path transform="translate(113.52 66.35)" d={WORDMARK} fill="var(--wordmark)" />
    </svg>
  );
}

export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export function Avatar({ profile, size = 26, title }) {
  if (!profile) {
    return <span className="avatar avatar-empty" style={{ width: size, height: size }} title={title || 'Unassigned'} />;
  }
  const photo = avatarUrl(profile.avatar_path);
  return (
    <span className="avatar" title={title || profile.full_name}
      style={{ width: size, height: size, background: profile.color, fontSize: size * 0.4 }}>
      {photo ? <img src={photo} alt="" loading="lazy" /> : initials(profile.full_name || profile.email)}
    </span>
  );
}

// The square checkbox: completing a task "closes the box".
export function Check({ checked, onChange, label, disabled, decorative = false }) {
  // Inside another button (Mark complete), only the look: a button can't hold a button.
  if (decorative) {
    return (
      <span className={`check${checked ? ' is-done' : ''}${disabled ? ' is-disabled' : ''}`} aria-hidden="true">
        <span className="check-lid" />
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
      </span>
    );
  }
  return (
    <button
      type="button"
      disabled={disabled}
      className={`check${checked ? ' is-done' : ''}`}
      aria-pressed={checked}
      aria-label={label || (checked ? 'Mark incomplete' : 'Mark complete')}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!checked);
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <span className="check-lid" />
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
    </button>
  );
}

export function PriorityTag({ value }) {
  if (!value) return null;
  const label = PRIORITIES.find((p) => p.value === value)?.label;
  return <span className={`tag tag-${value}`}>{label}</span>;
}

export function DueLabel({ value, completed }) {
  if (!value) return null;
  return <span className={`due ${dueTone(value, completed)}`}>{formatDue(value)}</span>;
}

export function CreatedLabel({ value, prefix = '' }) {
  if (!value) return null;
  return <span className="created" title={`Created ${new Date(value).toLocaleString()}`}>{prefix}{formatCreatedShort(value)}</span>;
}

/**
 * Closes a menu or popover on a mousedown outside `ref` or on Escape. Escape is caught first and
 * stops there, so it closes only this menu, not the task panel or modal underneath.
 */
export function useDismiss(ref, open, onClose) {
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => !ref.current?.contains(e.target) && onClose();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      onClose();
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [ref, open, onClose]);
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/**
 * For a dialog: moves focus into it (unless something inside already took it, e.g. autoFocus),
 * keeps Tab and Shift+Tab inside it, and gives focus back to what had it when the dialog closes.
 */
export function useFocusTrap(ref) {
  useEffect(() => {
    const box = ref.current;
    if (!box) return undefined;
    const before = document.activeElement;
    if (!box.contains(document.activeElement)) {
      const first = box.querySelector(FOCUSABLE);
      if (first) first.focus();
      else {
        box.tabIndex = -1;
        box.focus();
      }
    }
    const onKey = (e) => {
      if (e.key !== 'Tab') return;
      const items = [...box.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !box.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    box.addEventListener('keydown', onKey);
    return () => {
      box.removeEventListener('keydown', onKey);
      if (before && document.contains(before)) before.focus?.();
    };
  }, [ref]);
}

/** The centred "nothing here" block: a heading, optional text and an optional action. */
export function EmptyState({ title, children, action, className = '' }) {
  return (
    <div className={`empty-state ${className}`.trim()}>
      <h3>{title}</h3>
      {children && <p className="muted">{children}</p>}
      {action}
    </div>
  );
}

/** Overlapping avatars, with a "+N" bubble for the people past `max`. */
export function AvatarStack({ people, max = 3, size = 24, title }) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <span className="avatar-row" title={title}>
      {shown.map((p, i) => <Avatar key={p?.id ?? i} profile={p} size={size} />)}
      {rest > 0 && (
        <span className="avatar more" style={{ width: size, height: size }}>+{rest}</span>
      )}
    </span>
  );
}

export function Modal({ title, onClose, children, width = 440 }) {
  const ref = useRef(null);
  const boxRef = useRef(null);
  useFocusTrap(boxRef);
  useEffect(() => {
    // With modals stacked (a profile opened from the members list), Escape closes the top one only.
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const backdrops = document.querySelectorAll('.modal-backdrop');
      if (backdrops[backdrops.length - 1] === ref.current) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div ref={ref} className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={boxRef} className="modal" role="dialog" aria-modal="true" aria-label={title} style={{ maxWidth: width }}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon.x /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Text that becomes an input when clicked. Saves on Enter or blur.
export function EditableText({ value, onSave, className = '', placeholder, disabled, as: Tag = 'span' }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => setDraft(value), [value]);
  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commit = () => {
    setEditing(false);
    const next = draft.trim();
    if (next && next !== value) onSave(next);
    else setDraft(value);
  };

  if (disabled) return <Tag className={className}>{value}</Tag>;
  if (!editing) {
    return (
      <Tag className={`${className} editable`} tabIndex={0} role="button" title="Click to rename"
        onClick={() => setEditing(true)}
        onKeyDown={(e) => e.key === 'Enter' && setEditing(true)}>
        {value || placeholder}
      </Tag>
    );
  }
  return (
    <input
      ref={inputRef}
      className={`${className} editable-input`}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
        if (e.key === 'Escape') {
          setDraft(value);
          setEditing(false);
        }
      }}
      aria-label={placeholder || 'Name'}
    />
  );
}

// "Add task" control that turns into an input and stays open for fast entry.
export function InlineAdd({ label, placeholder, onAdd, className = '' }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const submit = async () => {
    const title = text.trim();
    if (!title) {
      setOpen(false);
      return;
    }
    setText('');
    await onAdd(title);
  };

  if (!open) {
    return (
      <button type="button" className={`inline-add ${className}`} onClick={() => setOpen(true)}>
        <Icon.plus width="16" height="16" /> {label}
      </button>
    );
  }
  return (
    <div className={`inline-add-form ${className}`}>
      <input
        autoFocus
        value={text}
        placeholder={placeholder}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => !text.trim() && setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') submit();
          if (e.key === 'Escape') {
            setText('');
            setOpen(false);
          }
        }}
        aria-label={placeholder}
      />
      <span className="hint">Enter to add, Esc to close</span>
    </div>
  );
}

export function AssigneeSelect({ value, members, onChange, compact, disabled, label = 'Assignee', emptyText = 'Unassigned' }) {
  return (
    <label className={`field-select${compact ? ' compact' : ''}`} onClick={(e) => e.stopPropagation()}>
      <Avatar profile={members.find((m) => m.user_id === value)?.profile} size={22} />
      {!compact && <span className="truncate">{members.find((m) => m.user_id === value)?.profile?.full_name || emptyText}</span>}
      <select value={value || ''} onChange={(e) => onChange(e.target.value || null)} aria-label={label} disabled={disabled}>
        <option value="">{emptyText}</option>
        {members.map((m) => (
          <option key={m.user_id} value={m.user_id}>{m.profile?.full_name || m.profile?.email}</option>
        ))}
      </select>
    </label>
  );
}

export function PrioritySelect({ value, onChange, disabled }) {
  return (
    <label className="field-select" onClick={(e) => e.stopPropagation()}>
      {value ? <PriorityTag value={value} /> : <span className="muted">None</span>}
      <select value={value || ''} onChange={(e) => onChange(e.target.value || null)} aria-label="Priority" disabled={disabled}>
        <option value="">None</option>
        {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
      </select>
    </label>
  );
}

export function DueInput({ value, completed, onChange, disabled }) {
  return (
    <label className="field-select" onClick={(e) => e.stopPropagation()}>
      {value ? <DueLabel value={value} completed={completed} /> : <span className="muted">No date</span>}
      <input type="date" value={value || ''} onChange={(e) => onChange(e.target.value || null)} aria-label="Due date" disabled={disabled} />
    </label>
  );
}
