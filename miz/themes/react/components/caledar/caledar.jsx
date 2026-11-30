"use client";

import * as React from "react";
import { cn } from "cn";
import { Button } from "@base-ui/react/button";
import { DayPicker } from "react-day-picker";
import { faIR } from "date-fns/locale/fa-IR";
import { enUS } from "date-fns/locale/en-US";
import { arSA } from "date-fns/locale/ar-SA";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { jalaaliMonthLength, toGregorian, toJalaali } from "jalaali-js";

const dayPickerClassNames = {
  root: "calendar-daypicker",
  months: "calendar-months",
  month: "calendar-month",
  nav: "calendar-nav",
  button_previous: "calendar-nav-button calendar-nav-button--previous",
  button_next: "calendar-nav-button calendar-nav-button--next",
  month_caption: "calendar-month-caption",
  dropdowns: "calendar-dropdowns",
  dropdown_root: "calendar-dropdown-root",
  dropdown: "calendar-dropdown",
  caption_label: "calendar-caption-label",
  months_dropdown: "calendar-months-dropdown",
  years_dropdown: "calendar-years-dropdown",
  month_grid: "calendar-month-grid",
  weekdays: "calendar-weekdays",
  weekday: "calendar-weekday",
  weeks: "calendar-weeks",
  week: "calendar-week",
  week_number_header: "calendar-week-number-header",
  week_number: "calendar-week-number",
  day: "calendar-day",
  day_button: "calendar-day-button",
  today: "calendar-today",
  outside: "calendar-outside",
  disabled: "calendar-disabled",
  hidden: "calendar-hidden",
  focused: "calendar-focused",
  selected: "calendar-selected",
  range_start: "calendar-range-start",
  range_middle: "calendar-range-middle",
  range_end: "calendar-range-end",
  footer: "calendar-footer",
  chevron: "calendar-chevron",
};

const dayPickerNumerals = new Set([
  "latn",
  "arab",
  "arabext",
  "deva",
  "geez",
  "beng",
  "guru",
  "gujr",
  "orya",
  "tamldec",
  "telu",
  "knda",
  "mlym",
  "thai",
  "mymr",
  "khmr",
  "laoo",
  "tibt",
]);

const localeByLanguage = {
  fa: faIR,
  en: enUS,
  ar: arSA,
};

const translations = {
  fa: {
    previousMonth: "ماه قبل",
    nextMonth: "ماه بعد",
    weekNumber: "شماره هفته",
    calendarType: "نوع تقویم",
    jalali: "شمسی",
    gregorian: "میلادی",
  },
  en: {
    previousMonth: "Previous month",
    nextMonth: "Next month",
    weekNumber: "Week number",
    calendarType: "Calendar type",
    jalali: "Persian",
    gregorian: "Gregorian",
  },
  ar: {
    previousMonth: "الشهر السابق",
    nextMonth: "الشهر التالي",
    weekNumber: "رقم الأسبوع",
    calendarType: "نوع التقويم",
    jalali: "فارسي",
    gregorian: "ميلادي",
  },
};

function getLanguageCode(lang) {
  return String(lang || "fa-IR").toLowerCase().split(/[-_]/)[0];
}

function getLocale(lang, customLocale) {
  if (customLocale) return customLocale;
  return localeByLanguage[getLanguageCode(lang)] ?? enUS;
}

function getDirection(lang) {
  const language = getLanguageCode(lang);
  return ["ar", "fa", "he", "ur", "ps", "sd", "ug", "yi"].includes(language)
    ? "rtl"
    : "ltr";
}

function getNumberingSystem(lang) {
  const numberingSystem = new Intl.NumberFormat(lang, {
    useGrouping: false,
  }).resolvedOptions().numberingSystem;

  return dayPickerNumerals.has(numberingSystem) ? numberingSystem : "latn";
}

function getCalendarFormatters(lang) {
  const persianLocale = new Intl.Locale(lang, {
    calendar: "persian",
  }).toString();

  return {
    number: new Intl.NumberFormat(lang, { useGrouping: false }),
    date: new Intl.DateTimeFormat(persianLocale, { dateStyle: "full" }),
    month: new Intl.DateTimeFormat(persianLocale, {
      month: "long",
      year: "numeric",
    }),
    weekdayShort: new Intl.DateTimeFormat(lang, { weekday: "short" }),
    weekdayLong: new Intl.DateTimeFormat(lang, { weekday: "long" }),
  };
}

function getLabels(lang) {
  return translations[getLanguageCode(lang)] ?? translations.en;
}

function CalendarChevron({
  orientation = "left",
  className,
  size = 16,
  dir = "ltr",
}) {
  const isPrevious = orientation === "left";
  const showLeft = dir === "rtl" ? !isPrevious : isPrevious;
  const Icon = showLeft ? IconChevronLeft : IconChevronRight;

  return (
    <Icon
      className={className}
      data-orientation={orientation}
      size={size}
      stroke={1.8}
      aria-hidden="true"
    />
  );
}

function localDate(year, month, day) {
  return new Date(year, month, day, 12, 0, 0, 0);
}

function startOfGregorianMonth(date) {
  return localDate(date.getFullYear(), date.getMonth(), 1);
}

function startOfDay(date) {
  return localDate(date.getFullYear(), date.getMonth(), date.getDate());
}

function dayNumber(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
}

function compareDays(first, second) {
  return dayNumber(first) - dayNumber(second);
}

function isSameDay(first, second) {
  return Boolean(first && second && compareDays(first, second) === 0);
}

function addDays(date, amount) {
  return localDate(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + amount,
  );
}

function jalaliMonthStart(date) {
  const { jy, jm } = toJalaali(date);
  const { gy, gm, gd } = toGregorian(jy, jm, 1);
  return localDate(gy, gm - 1, gd);
}

function addJalaliMonths(date, amount) {
  const { jy, jm } = toJalaali(date);
  const absoluteMonth = jy * 12 + (jm - 1) + amount;
  const nextYear = Math.floor(absoluteMonth / 12);
  const nextMonth = (((absoluteMonth % 12) + 12) % 12) + 1;
  const { gy, gm, gd } = toGregorian(nextYear, nextMonth, 1);

  return localDate(gy, gm - 1, gd);
}

function monthStart(date, system) {
  return system === "jalali"
    ? jalaliMonthStart(date)
    : startOfGregorianMonth(date);
}

function shiftMonth(date, amount, system) {
  if (system === "jalali") return addJalaliMonths(date, amount);
  return localDate(date.getFullYear(), date.getMonth() + amount, 1);
}

function getInitialDate(props) {
  if (props.defaultMonth) return props.defaultMonth;
  if (props.mode === "range") return props.selected?.from ?? new Date();
  if (props.mode === "multiple") return props.selected?.[0] ?? new Date();
  return props.selected ?? new Date();
}

function matcherMatches(date, matcher) {
  if (typeof matcher === "boolean") return matcher;
  if (matcher instanceof Date) return isSameDay(date, matcher);

  if (Array.isArray(matcher)) {
    return matcher.some((item) => isSameDay(date, item));
  }

  if (typeof matcher === "function") return matcher(date);
  if (!matcher || typeof matcher !== "object") return false;

  if (matcher.dayOfWeek !== undefined) {
    const days = Array.isArray(matcher.dayOfWeek)
      ? matcher.dayOfWeek
      : [matcher.dayOfWeek];

    return days.includes(date.getDay());
  }

  if (matcher.from || matcher.to) {
    return (
      (!matcher.from || compareDays(date, matcher.from) >= 0) &&
      (!matcher.to || compareDays(date, matcher.to) <= 0)
    );
  }

  if (matcher.after && matcher.before) {
    return (
      compareDays(date, matcher.after) > 0 &&
      compareDays(date, matcher.before) < 0
    );
  }

  if (matcher.before) return compareDays(date, matcher.before) < 0;
  if (matcher.after) return compareDays(date, matcher.after) > 0;

  return false;
}

function isCalendarDateDisabled(date, props) {
  if (props.minDate && compareDays(date, props.minDate) < 0) return true;
  if (props.maxDate && compareDays(date, props.maxDate) > 0) return true;
  if (!props.disabled) return false;

  const matchers = Array.isArray(props.disabled)
    ? props.disabled
    : [props.disabled];

  return matchers.some((matcher) => matcherMatches(date, matcher));
}

function getDayPickerDisabled(props) {
  const matchers = [];

  if (props.disabled) {
    matchers.push(
      ...(Array.isArray(props.disabled) ? props.disabled : [props.disabled]),
    );
  }

  if (props.minDate) {
    matchers.push({ before: startOfDay(props.minDate) });
  }

  if (props.maxDate) {
    matchers.push({ after: startOfDay(props.maxDate) });
  }

  return matchers.length ? matchers : undefined;
}

function getJalaliMonthDate(year, month) {
  const { gy, gm, gd } = toGregorian(year, month, 1);
  return localDate(gy, gm - 1, gd);
}

function getNextSelection(date, selected, props) {
  const mode = props.mode ?? "single";

  if (mode === "range") {
    if (!selected?.from || selected.to) {
      return { changed: true, selection: { from: date, to: undefined } };
    }

    const start = selected.from;
    const distance = Math.abs(compareDays(date, start));
    const isBefore = compareDays(date, start) < 0;

    if (props.min !== undefined && distance < props.min) {
      return { changed: false };
    }

    if (props.max !== undefined && distance > props.max) {
      return { changed: true, selection: { from: date, to: undefined } };
    }

    if (props.excludeDisabled) {
      const direction = isBefore ? -1 : 1;

      for (
        let cursor = addDays(start, direction);
        compareDays(cursor, date) * direction <= 0;
        cursor = addDays(cursor, direction)
      ) {
        if (isCalendarDateDisabled(cursor, props)) {
          return { changed: false };
        }
      }
    }

    return {
      changed: true,
      selection: isBefore
        ? { from: date, to: start }
        : { from: start, to: date },
    };
  }

  if (mode === "multiple") {
    const current = selected ?? [];
    const exists = current.some((item) => isSameDay(item, date));

    if (exists) {
      const minimum = Math.max(props.min ?? 0, props.required ? 1 : 0);

      if (current.length <= minimum) return { changed: false };

      return {
        changed: true,
        selection: current.filter((item) => !isSameDay(item, date)),
      };
    }

    if (props.max !== undefined && current.length >= props.max) {
      return { changed: false };
    }

    return {
      changed: true,
      selection: [...current, date].sort(compareDays),
    };
  }

  if (isSameDay(selected, date)) {
    return props.required
      ? { changed: false }
      : { changed: true, selection: undefined };
  }

  return { changed: true, selection: date };
}

function useCalendarSelection(props) {
  const [internalSelected, setInternalSelected] = React.useState(props.selected);
  const selected = props.selected !== undefined
    ? props.selected
    : internalSelected;

  const emitSelection = React.useCallback(
    (nextSelection, ...args) => {
      if (props.selected === undefined) {
        setInternalSelected(nextSelection);
      }

      props.onSelect?.(nextSelection, ...args);
    },
    [props.selected, props.onSelect],
  );

  const selectDate = React.useCallback(
    (date, ...args) => {
      const result = getNextSelection(date, selected, props);
      if (result.changed) emitSelection(result.selection, ...args);
    },
    [selected, props, emitSelection],
  );

  const handleDayPickerSelect = React.useCallback(
    (_nextSelection, triggerDate, modifiers, event) => {
      if (triggerDate instanceof Date) {
        selectDate(triggerDate, triggerDate, modifiers, event);
      }
    },
    [selectDate],
  );

  return { selected, selectDate, handleDayPickerSelect };
}

function JalaliCalendarMonth({
  date,
  selected,
  props,
  weekStartsOn,
  showOutsideDays,
  fixedWeeks,
  showWeekNumber,
  onDaySelect,
  showCaption,
  formatters,
  labels,
}) {
  const { jy, jm } = toJalaali(date);
  const firstGregorian = getJalaliMonthDate(jy, jm);
  const monthLength = jalaaliMonthLength(jy, jm);
  const offset = (firstGregorian.getDay() - weekStartsOn + 7) % 7;
  const weekCount = fixedWeeks
    ? 6
    : Math.ceil((offset + monthLength) / 7);
  const gridStart = addDays(firstGregorian, -offset);
  const weekdayNames = Array.from({ length: 7 }, (_, index) =>
    formatters.weekdayShort.format(localDate(2023, 0, index + 1)),
  );
  const weekdayLongNames = Array.from({ length: 7 }, (_, index) =>
    formatters.weekdayLong.format(localDate(2023, 0, index + 1)),
  );
  const orderedWeekdays = Array.from({ length: 7 }, (_, index) => {
    const dayIndex = (weekStartsOn + index) % 7;
    return {
      short: weekdayNames[dayIndex],
      long: weekdayLongNames[dayIndex],
      dayIndex,
    };
  });
  const selectedRange = props.mode === "range" ? selected : undefined;
  const selectedDates = props.mode === "multiple" ? selected ?? [] : [];
  const monthLabel = formatters.month.format(firstGregorian);

  return (
    <section
      className="calendar-jalali-month"
      aria-label={monthLabel}
    >
      {showCaption && (
        <div className="calendar-jalali-month-caption">{monthLabel}</div>
      )}

      <table className="calendar-month-grid" role="grid">
        <thead>
          <tr className="calendar-weekdays">
            {showWeekNumber && (
              <th
                className="calendar-week-number-header"
                aria-label={labels.weekNumber}
              >
                #
              </th>
            )}

            {orderedWeekdays.map((weekday) => (
              <th
                className="calendar-weekday"
                key={weekday.dayIndex}
                scope="col"
                aria-label={weekday.long}
                title={weekday.long}
              >
                {weekday.short}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="calendar-weeks">
          {Array.from({ length: weekCount }, (_, weekIndex) => (
            <tr className="calendar-week" key={weekIndex}>
              {showWeekNumber && (
                <td className="calendar-week-number">
                  {formatters.number.format(weekIndex + 1)}
                </td>
              )}

              {Array.from({ length: 7 }, (_, dayIndex) => {
                const dateAtCell = addDays(
                  gridStart,
                  weekIndex * 7 + dayIndex,
                );
                const cellJalali = toJalaali(dateAtCell);
                const isOutside = cellJalali.jy !== jy || cellJalali.jm !== jm;
                const isDisabled = isCalendarDateDisabled(dateAtCell, props);
                const isToday = isSameDay(dateAtCell, new Date());

                if (isOutside && !showOutsideDays) {
                  return (
                    <td
                      className="calendar-day calendar-day--empty"
                      key={dayIndex}
                      aria-hidden="true"
                    />
                  );
                }

                let isSelected = false;
                let isRangeStart = false;
                let isRangeEnd = false;
                let isRangeMiddle = false;

                if (props.mode === "range" && selectedRange?.from) {
                  const rangeEnd = selectedRange.to ?? selectedRange.from;
                  const from = compareDays(selectedRange.from, rangeEnd) <= 0
                    ? selectedRange.from
                    : rangeEnd;
                  const to = compareDays(selectedRange.from, rangeEnd) <= 0
                    ? rangeEnd
                    : selectedRange.from;

                  isSelected =
                    compareDays(dateAtCell, from) >= 0 &&
                    compareDays(dateAtCell, to) <= 0;
                  isRangeStart = isSameDay(dateAtCell, from);
                  isRangeEnd = Boolean(selectedRange.to) && isSameDay(dateAtCell, to);
                  isRangeMiddle = isSelected && !isRangeStart && !isRangeEnd;
                } else if (props.mode === "multiple") {
                  isSelected = selectedDates.some((item) =>
                    isSameDay(item, dateAtCell),
                  );
                } else {
                  isSelected = isSameDay(selected, dateAtCell);
                }

                const classes = cn(
                  "calendar-day",
                  isToday && "calendar-today",
                  isOutside && "calendar-outside",
                  isDisabled && "calendar-disabled",
                  isSelected && "calendar-selected",
                  isRangeStart && "calendar-range-start",
                  isRangeMiddle && "calendar-range-middle",
                  isRangeEnd && "calendar-range-end",
                );

                return (
                  <td
                    className={classes}
                    key={dayIndex}
                    role="gridcell"
                    aria-selected={isSelected}
                    data-selected={isSelected ? "true" : undefined}
                  >
                    <Button
                      type="button"
                      className={cn(
                        "calendar-day-button",
                        isSelected && "calendar-selected",
                      )}
                      disabled={isDisabled}
                      aria-label={formatters.date.format(dateAtCell)}
                      aria-pressed={isSelected}
                      aria-selected={isSelected}
                      data-selected={isSelected ? "true" : undefined}
                      onClick={() => onDaySelect(dateAtCell, isOutside)}
                    >
                      {formatters.number.format(cellJalali.jd)}
                    </Button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function JalaliCalendar({
  props,
  month,
  onMonthChange,
  selected,
  onDateSelect,
  formatters,
  labels,
  dir,
  weekStartsOn,
}) {
  const numberOfMonths = Math.max(1, props.numberOfMonths ?? 1);
  const showOutsideDays = props.showOutsideDays ?? true;
  const fixedWeeks = props.fixedWeeks ?? false;
  const showWeekNumber = props.showWeekNumber ?? false;
  const { jy, jm } = toJalaali(month);
  const previousMonth = shiftMonth(month, -numberOfMonths, "jalali");
  const nextMonth = shiftMonth(month, numberOfMonths, "jalali");

  const previousDisabled = Boolean(
    props.startMonth &&
      compareDays(previousMonth, monthStart(props.startMonth, "jalali")) < 0,
  );
  const nextDisabled = Boolean(
    props.endMonth &&
      compareDays(nextMonth, monthStart(props.endMonth, "jalali")) > 0,
  );

  const updateMonth = (amount) => {
    onMonthChange(shiftMonth(month, amount, "jalali"));
  };

  return (
    <div className="calendar-jalali">
      <div className="calendar-header">
        <Button
          type="button"
          className="calendar-nav-button"
          disabled={previousDisabled}
          aria-label={labels.previousMonth}
          onClick={() => updateMonth(-numberOfMonths)}
        >
          <CalendarChevron orientation="left" dir={dir} size={18} />
        </Button>

        <div className="calendar-header-title">
          {formatters.month.format(month)}
        </div>

        <Button
          type="button"
          className="calendar-nav-button"
          disabled={nextDisabled}
          aria-label={labels.nextMonth}
          onClick={() => updateMonth(numberOfMonths)}
        >
          <CalendarChevron orientation="right" dir={dir} size={18} />
        </Button>
      </div>

      <div
        className="calendar-jalali-months"
        data-month-count={numberOfMonths}
      >
        {Array.from({ length: numberOfMonths }, (_, index) => (
          <JalaliCalendarMonth
            key={`${jy}-${jm}-${index}`}
            date={shiftMonth(month, index, "jalali")}
            selected={selected}
            props={props}
            weekStartsOn={weekStartsOn}
            showOutsideDays={showOutsideDays}
            fixedWeeks={fixedWeeks}
            showWeekNumber={showWeekNumber}
            formatters={formatters}
            labels={labels}
            onDaySelect={(selectedDate, outside) => {
              onDateSelect(selectedDate);

              if (outside && numberOfMonths === 1) {
                onMonthChange(jalaliMonthStart(selectedDate));
              }
            }}
            showCaption={index > 0}
          />
        ))}
      </div>

      {props.footer && (
        <div className="calendar-footer">{props.footer}</div>
      )}
    </div>
  );
}

function GregorianCalendar({
  props,
  month,
  onMonthChange,
  selected,
  onSelect,
  locale,
  lang,
  dir,
  numerals,
  weekStartsOn,
}) {
  const Chevron = React.useCallback(
    (chevronProps) => <CalendarChevron {...chevronProps} dir={dir} />,
    [dir],
  );

  const commonProps = {
    classNames: dayPickerClassNames,
    components: { Chevron },
    locale,
    dir,
    lang,
    numerals,
    weekStartsOn,
    showOutsideDays: props.showOutsideDays ?? true,
    showWeekNumber: props.showWeekNumber ?? false,
    fixedWeeks: props.fixedWeeks ?? false,
    numberOfMonths: Math.max(1, props.numberOfMonths ?? 1),
    captionLayout: "label",
    disabled: getDayPickerDisabled(props),
    month,
    onMonthChange,
    startMonth: props.startMonth,
    endMonth: props.endMonth,
    autoFocus: props.autoFocus,
    footer: props.footer,
  };

  if (props.mode === "range") {
    return (
      <DayPicker
        {...commonProps}
        mode="range"
        selected={selected}
        onSelect={onSelect}
        min={props.min}
        max={props.max}
        required={props.required}
        excludeDisabled={props.excludeDisabled}
      />
    );
  }

  if (props.mode === "multiple") {
    return (
      <DayPicker
        {...commonProps}
        mode="multiple"
        selected={selected}
        onSelect={onSelect}
        min={props.min}
        max={props.max}
        required={props.required}
      />
    );
  }

  return (
    <DayPicker
      {...commonProps}
      mode="single"
      selected={selected}
      onSelect={onSelect}
      required={props.required}
    />
  );
}

export function Calendar(props) {
  const lang = props.lang ?? "fa-IR";
  const locale = React.useMemo(
    () => getLocale(lang, props.locale),
    [lang, props.locale],
  );
  const dir = props.dir ?? getDirection(lang);
  const numerals = props.numerals ?? getNumberingSystem(lang);
  const formatters = React.useMemo(
    () => getCalendarFormatters(lang),
    [lang],
  );
  const labels = { ...getLabels(lang), ...props.labels };
  const weekStartsOn =
    props.weekStartsOn ?? locale.options?.weekStartsOn ?? (dir === "rtl" ? 6 : 0);

  const [internalSystem, setInternalSystem] = React.useState("jalali");
  const system = props.calendarSystem ?? internalSystem;
  const { selected, selectDate, handleDayPickerSelect } =
    useCalendarSelection(props);

  const [internalMonth, setInternalMonth] = React.useState(() =>
    monthStart(getInitialDate(props), props.calendarSystem ?? "jalali"),
  );
  const visibleMonth = props.month ?? internalMonth;

  const handleMonthChange = React.useCallback(
    (nextMonth) => {
      if (props.month === undefined) {
        setInternalMonth(monthStart(nextMonth, system));
      }

      props.onMonthChange?.(nextMonth);
    },
    [props.month, props.onMonthChange, system],
  );

  const handleSystemChange = (nextSystem) => {
    if (!props.calendarSystem) {
      setInternalSystem(nextSystem);

      if (props.month === undefined) {
        setInternalMonth((currentMonth) =>
          monthStart(currentMonth, nextSystem),
        );
      }
    }

    props.onCalendarSystemChange?.(nextSystem);
  };

  return (
    <div
      className={cn("calendar", props.className)}
      dir={dir}
      lang={lang}
      data-calendar-system={system}
    >
      {props.showCalendarSwitcher === true && (
        <div
          className="calendar-switcher"
          role="group"
          aria-label={labels.calendarType}
        >
          <Button
            type="button"
            className="calendar-switch-button"
            aria-pressed={system === "jalali"}
            onClick={() => handleSystemChange("jalali")}
          >
            {labels.jalali}
          </Button>

          <Button
            type="button"
            className="calendar-switch-button"
            aria-pressed={system === "gregorian"}
            onClick={() => handleSystemChange("gregorian")}
          >
            {labels.gregorian}
          </Button>
        </div>
      )}

      {system === "jalali" ? (
        <JalaliCalendar
          props={props}
          month={visibleMonth}
          onMonthChange={handleMonthChange}
          selected={selected}
          onDateSelect={selectDate}
          formatters={formatters}
          labels={labels}
          dir={dir}
          weekStartsOn={weekStartsOn}
        />
      ) : (
        <GregorianCalendar
          props={props}
          month={visibleMonth}
          onMonthChange={handleMonthChange}
          selected={selected}
          onSelect={handleDayPickerSelect}
          locale={locale}
          lang={lang}
          dir={dir}
          numerals={numerals}
          weekStartsOn={weekStartsOn}
        />
      )}
    </div>
  );
}
