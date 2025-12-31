'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import { DayPicker } from "react-day-picker"

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

// export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar(props: any) {
  // This component is temporarily disabled due to missing react-day-picker dependency
  return null;
  // <DayPicker ... />
}
Calendar.displayName = 'Calendar';

export { Calendar };
