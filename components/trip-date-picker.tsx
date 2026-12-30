import { useEffect, useMemo, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import {
  Brand,
  FontWeight,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';

import { ScalePressable } from '@/components/scale-pressable';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';

export type TripDateParts = {
  day: number;
  month: number;
  year: number;
};

type CalendarDay = TripDateParts & {
  dateValue: string;
  isCurrentMonth: boolean;
  isSelectable: boolean;
};

type TripDatePickerProps = {
  endDate: string | null;
  maxDate?: string;
  minDate?: string;
  onClose: () => void;
  onConfirm: (startDate: string, endDate: string) => void;
  startDate: string | null;
  visible: boolean;
};

const weekdayLabels = ['일', '월', '화', '수', '목', '금', '토'];

export function formatTripDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function parseDateValue(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  return { day, month, year };
}

function createDateValue({ day, month, year }: TripDateParts) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function addDays(date: Date, days: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function compareDateParts(left: TripDateParts, right: TripDateParts) {
  return createDateValue(left).localeCompare(createDateValue(right));
}

function shiftMonth(parts: TripDateParts, offset: number) {
  const date = new Date(parts.year, parts.month - 1 + offset, 1);
  return { day: 1, month: date.getMonth() + 1, year: date.getFullYear() };
}

function getCalendarDays(monthParts: TripDateParts, minDate: TripDateParts, maxDate: TripDateParts) {
  const firstDay = new Date(monthParts.year, monthParts.month - 1, 1);
  const firstWeekday = firstDay.getDay();
  const daysInMonth = new Date(monthParts.year, monthParts.month, 0).getDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const firstCalendarDate = addDays(firstDay, -firstWeekday);

  return Array.from({ length: totalCells }, (_, index): CalendarDay => {
    const date = addDays(firstCalendarDate, index);
    const parts = { day: date.getDate(), month: date.getMonth() + 1, year: date.getFullYear() };
    const dateValue = createDateValue(parts);

    return {
      ...parts,
      dateValue,
      isCurrentMonth: parts.month === monthParts.month && parts.year === monthParts.year,
      isSelectable: compareDateParts(parts, minDate) >= 0 && compareDateParts(parts, maxDate) <= 0,
    };
  });
}

function isDateInRange(value: string, startDate: string | null, endDate: string | null) {
  return Boolean(startDate && endDate && value >= startDate && value <= endDate);
}

export function TripDatePicker({ endDate, maxDate, minDate, onClose, onConfirm, startDate, visible }: TripDatePickerProps) {
  const { bottomSafeInset, horizontalPadding } = useResponsiveLayout();
  const today = useMemo(() => new Date(), []);
  const resolvedMinDate = minDate ?? formatTripDate(today);
  const resolvedMaxDate = maxDate ?? formatTripDate(addDays(today, 179));
  const [draftStartDate, setDraftStartDate] = useState<string | null>(startDate);
  const [draftEndDate, setDraftEndDate] = useState<string | null>(endDate);
  const [isSelectingEndDate, setIsSelectingEndDate] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState<TripDateParts>(() => ({
    ...parseDateValue(startDate ?? resolvedMinDate),
    day: 1,
  }));

  useEffect(() => {
    if (!visible) {
      return;
    }

    const initialDate = startDate ?? resolvedMinDate;
    setDraftStartDate(startDate);
    setDraftEndDate(endDate);
    setIsSelectingEndDate(false);
    setCalendarMonth({ ...parseDateValue(initialDate), day: 1 });
  }, [endDate, resolvedMinDate, startDate, visible]);

  const minDateParts = parseDateValue(resolvedMinDate);
  const maxDateParts = parseDateValue(resolvedMaxDate);
  const calendarDays = useMemo(() => getCalendarDays(calendarMonth, parseDateValue(resolvedMinDate), parseDateValue(resolvedMaxDate)), [calendarMonth, resolvedMaxDate, resolvedMinDate]);
  const hasDateChanges = draftStartDate !== startDate || draftEndDate !== endDate;
  const canGoPrevMonth = compareDateParts(shiftMonth(calendarMonth, -1), { ...minDateParts, day: 1 }) >= 0;
  const canGoNextMonth = compareDateParts(shiftMonth(calendarMonth, 1), { ...maxDateParts, day: 1 }) <= 0;

  const handleDateSelect = (day: CalendarDay) => {
    if (!day.isSelectable) {
      return;
    }

    if (!draftStartDate || !isSelectingEndDate || day.dateValue < draftStartDate) {
      setDraftStartDate(day.dateValue);
      setDraftEndDate(day.dateValue);
      setIsSelectingEndDate(true);
      return;
    }

    setDraftEndDate(day.dateValue);
    setIsSelectingEndDate(false);
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable accessibilityLabel="날짜 선택 닫기" onPress={onClose} style={StyleSheet.absoluteFill} />
        <View style={[styles.sheet, { paddingBottom: bottomSafeInset + Spacing.lg, paddingHorizontal: horizontalPadding }]}>
          <AppText variant="title" style={styles.sheetTitle}>날짜 선택</AppText>
          <View style={styles.calendarHeader}>
            <AppText variant="listTitle" style={styles.monthTitle}>{calendarMonth.year}년 {calendarMonth.month}월</AppText>
            <View style={styles.monthButtons}>
              <Pressable accessibilityLabel="이전 달" disabled={!canGoPrevMonth} onPress={() => setCalendarMonth((current) => shiftMonth(current, -1))} style={styles.monthButton}>
                <AppText variant="inherit" style={[styles.monthButtonText, !canGoPrevMonth && styles.disabledMonthButtonText]}>‹</AppText>
              </Pressable>
              <Pressable accessibilityLabel="다음 달" disabled={!canGoNextMonth} onPress={() => setCalendarMonth((current) => shiftMonth(current, 1))} style={styles.monthButton}>
                <AppText variant="inherit" style={[styles.monthButtonText, !canGoNextMonth && styles.disabledMonthButtonText]}>›</AppText>
              </Pressable>
            </View>
          </View>
          <View style={styles.weekdayRow}>
            {weekdayLabels.map((day) => <AppText variant="meta" key={day} style={styles.weekdayText}>{day}</AppText>)}
          </View>
          <View style={styles.calendarGrid}>
            {calendarDays.map((day) => {
              const isSelected = isDateInRange(day.dateValue, draftStartDate, draftEndDate);
              const isStart = day.dateValue === draftStartDate;
              const isEnd = day.dateValue === draftEndDate;

              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ disabled: !day.isSelectable, selected: isSelected }}
                  disabled={!day.isSelectable}
                  key={day.dateValue}
                  onPress={() => handleDateSelect(day)}
                  style={styles.dayCell}>
                  {isSelected ? <View style={[styles.rangeFill, isStart && styles.rangeStart, isEnd && styles.rangeEnd]} /> : null}
                  <AppText variant="text" style={[styles.dayText, !day.isCurrentMonth && styles.outsideMonthText, !day.isSelectable && styles.disabledDayText, isSelected && styles.selectedDayText]}>{day.day}</AppText>
                </Pressable>
              );
            })}
          </View>
          <ScalePressable
            accessibilityRole="button"
            disabled={!hasDateChanges}
            onPress={() => hasDateChanges && draftStartDate && draftEndDate && onConfirm(draftStartDate, draftEndDate)}
            pressedScale={0.98}
            style={[styles.confirmButton, hasDateChanges ? styles.activeConfirmButton : styles.disabledConfirmButton]}>
            <AppText variant="button" style={[styles.confirmButtonText, hasDateChanges && styles.activeConfirmButtonText]}>선택</AppText>
          </ScalePressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    paddingTop: Spacing.sectionTop,
  },
  sheetTitle: {
    color: '#10161F',
    marginBottom: Spacing[26],
  },
  calendarHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  monthTitle: {
    color: '#10161F',
  },
  monthButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  monthButton: {
    alignItems: 'center',
    height: Size.monthButton,
    justifyContent: 'center',
    width: Size.monthButton,
  },
  monthButtonText: {
    color: '#10161F',
    ...TextSymbol.monthArrow,
  },
  disabledMonthButtonText: {
    color: '#D8E0E4',
  },
  weekdayRow: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
  },
  weekdayText: {
    color: '#303940',
    flex: 1,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.xxs,
    minHeight: Size.calendarMinHeight,
  },
  dayCell: {
    alignItems: 'center',
    height: Size.dayCell,
    justifyContent: 'center',
    width: '14.2%',
  },
  rangeFill: {
    backgroundColor: Brand[200],
    bottom: 3,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 3,
  },
  rangeStart: {
    borderBottomLeftRadius: Radius.calendarRange,
    borderTopLeftRadius: Radius.calendarRange,
    left: 0,
  },
  rangeEnd: {
    borderBottomRightRadius: Radius.calendarRange,
    borderTopRightRadius: Radius.calendarRange,
    right: 0,
  },
  dayText: {
    color: '#222B31',
    zIndex: 1,
  },
  outsideMonthText: {
    color: '#D8E0E4',
  },
  disabledDayText: {
    color: '#D8E0E4',
  },
  selectedDayText: {
    color: '#10161F',
    fontWeight: FontWeight.semiBold,
  },
  confirmButton: {
    alignItems: 'center',
    borderRadius: Radius.buttonLarge,
    height: Size.primaryButtonHeight,
    justifyContent: 'center',
    marginTop: Spacing.actionGap,
  },
  activeConfirmButton: {
    backgroundColor: Brand[400],
  },
  disabledConfirmButton: {
    backgroundColor: Brand[100],
  },
  confirmButtonText: {
    color: Brand[500],
  },
  activeConfirmButtonText: {
    color: '#FFFFFF',
  },
});
