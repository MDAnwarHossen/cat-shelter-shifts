import React, { useReducer, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { initialShifts, people, remaining, status, personal, book, cancel, Shift } from './src/model';
import { colors, styles } from './src/styles';

type Screen = 'weekly' | 'details' | 'mine';
type Filter = 'all' | 'unfilled' | 'vet';

type State = {
  shifts: Shift[];
  persona: string;
  screen: Screen;
  selected: string;
  previous: 'weekly' | 'mine';
  message: string;
  error: boolean;
  confirming: string | null;
  choosing: boolean;
};

type Action =
  | { type: 'navigate'; screen: 'weekly' | 'mine' }
  | { type: 'details'; id: string }
  | { type: 'back' }
  | { type: 'choose' }
  | { type: 'persona'; id: string }
  | { type: 'book' }
  | { type: 'confirm'; id: string }
  | { type: 'dismiss' }
  | { type: 'cancel' };

// CS-NFR02: Session data starts from the hard-coded sample shifts.
const initial: State = {
  shifts: initialShifts,
  persona: 'S',
  screen: 'weekly',
  selected: '1',
  previous: 'weekly',
  message: '',
  error: false,
  confirming: null,
  choosing: false,
};

function reducer(s: State, a: Action): State {
  const clear = { ...s, message: '', error: false, confirming: null, choosing: false };
  switch (a.type) {
    case 'navigate':
      return { ...clear, screen: a.screen };
    case 'details':
      return {
        ...clear,
        selected: a.id,
        screen: 'details',
        previous: s.screen === 'mine' ? 'mine' : 'weekly',
      };
    case 'back':
      return { ...clear, screen: s.previous };
    case 'choose':
      return { ...clear, choosing: !s.choosing };
    case 'persona':
      return { ...clear, persona: a.id };
    case 'book': {
      const p = people.find((item) => item.id === s.persona)!;
      const result = book(s.shifts, s.selected, p);
      return {
        ...clear,
        shifts: result.shifts,
        screen: result.error ? 'details' : 'mine',
        error: Boolean(result.error),
        message: result.error ?? 'Booking confirmed.',
      };
    }
    case 'confirm':
      return { ...clear, confirming: a.id };
    case 'dismiss':
      return clear;
    case 'cancel': {
      if (!s.confirming) return clear;
      const result = cancel(s.shifts, s.confirming, s.persona);
      return {
        ...clear,
        shifts: result.shifts,
        error: Boolean(result.error),
        message: result.error ?? 'Cancellation confirmed.',
      };
    }
  }
}

function dateLabel(s: Shift) {
  return new Date(`${s.day}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

// CS-UI06 / CS-UI08 -> CS-FR02: Shared text status indicator.
function StatusBadge({ shift }: { shift: Shift }) {
  const value = status(shift);
  const bg =
    value === 'Unfilled'
      ? colors.dangerBg
      : value === 'Full'
        ? colors.surfaceSubtle
        : colors.successBg;
  const fg =
    value === 'Unfilled'
      ? colors.danger
      : value === 'Full'
        ? colors.textSecondary
        : colors.success;

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{value}</Text>
    </View>
  );
}

// CS-UI12 -> CS-FR11, CS-FR12, CS-FR13, CS-FR14, CS-FR15, CS-FR17, CS-FR18, CS-FR23: Text feedback.
function Notice({ message, error }: { message: string; error: boolean }) {
  if (!message) return null;
  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[
        styles.notice,
        {
          backgroundColor: error ? colors.dangerBg : colors.successBg,
          color: error ? colors.danger : colors.success,
        },
      ]}
    >
      {message}
    </Text>
  );
}

function AppContent() {
  const [s, dispatch] = useReducer(reducer, initial);
  const [filter, setFilter] = useState<Filter>('all');

  // CS-FR24, CS-FR25, CS-FR26: Filter the current session shift list.
  const filteredShifts = s.shifts.filter((shift) => {
    if (filter === 'unfilled')
      return remaining(shift) > 0;
    if (filter === 'vet') return Boolean(shift.trip);
    return true;
  });

  const person = people.find((p) => p.id === s.persona)!;
  const shift = s.shifts.find((x) => x.id === s.selected)!;
  const mine = personal(s.shifts, s.persona);
  const title =
    s.screen === 'weekly' ? 'Weekly Shifts' : s.screen === 'mine' ? 'My Shifts' : 'Shift Details';

  const roleSummary =
    person.role === 'coordinator'
      ? 'Coordinator · Overview only'
      : person.medication
        ? 'Medication authorized'
        : 'Standard volunteer';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style="light" />
      <View style={styles.container}>
        {/* CS-UI01 -> CS-FR01, CS-NFR01: Header, week chip, safe area and scrollable page. */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandLabel}>CAT SHELTER</Text>
            <Text accessibilityRole="header" style={styles.title}>
              {title}
            </Text>
          </View>
          <View style={styles.dateChip}>
            <Text style={styles.dateChipText}>7–13 Dec 2026</Text>
          </View>
        </View>

        {/* CS-UI01 -> CS-NFR01: Vertical scrolling for content; verify maximum font size on the final device. */}
        <ScrollView key={s.screen} contentContainerStyle={styles.content}>
          {/* WEEKLY SCREEN */}
          {s.screen === 'weekly' && (
            <>
              {/* CS-UI02 -> CS-FR04: Persona name, role summary, Switch and profile list. */}
              <View style={styles.personaBar}>
                <View style={styles.personaHeader}>
                  <View style={styles.personaInfo}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{person.name.charAt(0)}</Text>
                    </View>
                    <View style={styles.flex1}>
                      <Text style={styles.personaName}>{person.name}</Text>
                      <Text style={styles.personaSub}>{roleSummary}</Text>
                    </View>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => dispatch({ type: 'choose' })}
                    style={({ pressed }) => [styles.switchBtn, pressed && { opacity: 0.7 }]}
                  >
                    <Text style={styles.switchBtnText}>
                      {s.choosing ? 'Close' : 'Switch'}
                    </Text>
                  </Pressable>
                </View>

                {s.choosing && (
                  <View style={styles.personaDropdown}>
                    {people.map((p) => {
                      const active = p.id === s.persona;
                      return (
                        <Pressable
                          key={p.id}
                          accessibilityRole="button"
                          onPress={() => dispatch({ type: 'persona', id: p.id })}
                          style={[styles.personaOption, active && styles.personaOptionActive]}
                        >
                          <Text style={styles.personaOptionText}>{p.name}</Text>
                          {active && <Text style={styles.personaOptionCheck}>Active</Text>}
                        </Pressable>
                      );
                    })}
                  </View>
                )}
              </View>

              {/* CS-UI03 -> CS-FR05: Coordinator statistics: Unfilled / Full / Total. */}
              {person.role === 'coordinator' && (
                <View style={styles.summaryStrip}>
                  <View style={styles.summaryStat}>
                    <Text style={[styles.summaryValue, { color: colors.danger }]}>
                      {s.shifts.filter((x) => status(x) === 'Unfilled').length}
                    </Text>
                    <Text style={styles.summaryLabel}>Unfilled</Text>
                  </View>
                  <View style={styles.summaryDivider} />
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryValue}>
                      {s.shifts.filter((x) => status(x) === 'Full').length}
                    </Text>
                    <Text style={styles.summaryLabel}>Full</Text>
                  </View>
                  <View style={styles.summaryDivider} />
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryValue}>{s.shifts.length}</Text>
                    <Text style={styles.summaryLabel}>Total</Text>
                  </View>
                </View>
              )}

              {/* CS-UI04 -> CS-FR24, CS-FR25, CS-FR26, CS-FR27: All / Unfilled / Vet Trips buttons and result counter. */}
              <View style={styles.filterRow}>
                <View style={styles.pillGroup}>
                  {(
                    [
                      ['all', 'All'],
                      ['unfilled', 'Unfilled'],
                      ['vet', 'Vet Trips'],
                    ] as const
                  ).map(([key, label]) => {
                    const active = filter === key;
                    return (
                      <Pressable
                        key={key}
                        accessibilityRole="button"
                        onPress={() => setFilter(key)}
                        style={[styles.pill, active && styles.pillActive]}
                      >
                        <Text style={[styles.pillText, active && styles.pillTextActive]}>
                          {label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                <Text style={styles.countText}>
                  {filteredShifts.length}/{s.shifts.length}
                </Text>
              </View>

              {/* CS-UI05 -> CS-FR28: No matching shifts card. */}
              {filteredShifts.length === 0 && (
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>No matching shifts</Text>
                  <Text style={styles.body}>Try switching back to All shifts.</Text>
                </View>
              )}

              {/* CS-UI06 -> CS-FR01, CS-FR02, CS-FR03, CS-FR06: Weekly shift card, status badge, remaining places and Details action. */}
              {filteredShifts.map((x) => (
                <Pressable
                  key={x.id}
                  accessibilityRole="button"
                  onPress={() => dispatch({ type: 'details', id: x.id })}
                  style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
                >
                  <View style={styles.cardTopRow}>
                    <Text style={styles.cardMeta}>
                      {dateLabel(x)} · {x.start}–{x.end}
                    </Text>
                    <StatusBadge shift={x} />
                  </View>

                  <Text style={styles.cardTitle}>{x.task}</Text>

                  <View style={styles.cardFooter}>
                    <Text style={styles.spotsText}>
                      {remaining(x)} {remaining(x) === 1 ? 'place' : 'places'} remaining
                    </Text>
                    <Text style={styles.linkText}>Details →</Text>
                  </View>
                </Pressable>
              ))}
            </>
          )}

          {/* DETAILS SCREEN */}
          {s.screen === 'details' && (
            <>
              {/* CS-UI07 -> CS-FR29: Back link with destination-specific text. */}
              <Pressable
                accessibilityRole="button"
                onPress={() => dispatch({ type: 'back' })}
                style={styles.backBtn}
              >
                <Text style={styles.backBtnText}>
                  {s.previous === 'mine'
                    ? '← Back to My Shifts'
                    : '← Back to schedule'}
                </Text>
              </Pressable>

              {/* CS-UI08 -> CS-FR02, CS-FR03, CS-FR06: Details header, shift status and places remaining. */}
              <View style={styles.card}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.cardMeta}>
                    {dateLabel(shift)} · {shift.start}–{shift.end}
                  </Text>
                  <StatusBadge shift={shift} />
                </View>

                <Text style={styles.detailTitle}>{shift.task}</Text>
                <Text style={styles.spotsText}>
                  {remaining(shift)} {remaining(shift) === 1 ? 'place' : 'places'} remaining
                </Text>

                {/* CS-UI09 -> CS-FR06: Task, assigned volunteers and cats sections. */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Tasks</Text>
                  <Text style={styles.body}>{shift.description}</Text>
                </View>

                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Assigned Volunteers</Text>
                  <Text style={styles.body}>
                    {shift.assigned.map((id) => people.find((p) => p.id === id)?.name ?? id).join(', ') ||
                      'None yet'}
                  </Text>
                </View>

                {shift.cats.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Cats</Text>
                    <Text style={styles.body}>{shift.cats.join(', ')}</Text>
                  </View>
                )}

                {/* CS-UI10 -> CS-FR07, CS-FR08: Care, safety and medication callouts. */}
                {shift.care && (
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Care Instructions</Text>
                    <Text style={styles.body}>{shift.care}</Text>
                  </View>
                )}

                {shift.safety && (
                  <View style={styles.calloutWarn}>
                    <Text style={styles.calloutTitle}>Safety Notes</Text>
                    <Text style={styles.calloutBody}>{shift.safety}</Text>
                  </View>
                )}

                {shift.medication && (
                  <View style={styles.calloutWarn}>
                    <Text style={styles.calloutTitle}>Medication Instructions</Text>
                    <Text style={styles.calloutBody}>{shift.medication}</Text>
                    <Text style={[styles.calloutBody, { fontWeight: '700', marginTop: 2 }]}>
                      {person.medication
                        ? '✓ Authorization verified (demo)'
                        : 'Independent medication authorization required'}
                    </Text>
                  </View>
                )}

                {/* CS-UI11 -> CS-FR09: Veterinary trip key-value rows. */}
                {shift.trip && (
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Veterinary Trip</Text>
                    <View style={styles.kvRow}>
                      <Text style={styles.kvKey}>Cat</Text>
                      <Text style={styles.kvVal}>{shift.trip.cat}</Text>
                    </View>
                    <View style={styles.kvRow}>
                      <Text style={styles.kvKey}>Departure</Text>
                      <Text style={styles.kvVal}>{shift.trip.departure}</Text>
                    </View>
                    <View style={styles.kvRow}>
                      <Text style={styles.kvKey}>Clinic</Text>
                      <Text style={styles.kvVal}>{shift.trip.clinic}</Text>
                    </View>
                    <View style={styles.kvRow}>
                      <Text style={styles.kvKey}>Carrier</Text>
                      <Text style={styles.kvVal}>{shift.trip.carrier}</Text>
                    </View>
                  </View>
                )}

                {/* CS-UI12 -> CS-FR11, CS-FR12, CS-FR13, CS-FR14, CS-FR15, CS-FR17, CS-FR18, CS-FR23: Success/error Notice with readable message. */}
                <Notice message={s.message} error={s.error} />

                {/* CS-UI13 -> CS-FR10, CS-FR12, CS-FR13, CS-FR14, CS-FR15, CS-FR16, CS-FR17, CS-FR18: Join Shift / coordinator review message. */}
                {person.role === 'coordinator' ? (
                  <Text style={styles.spotsText}>
                    Coordinator review mode — switch to a volunteer to book shifts.
                  </Text>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => dispatch({ type: 'book' })}
                    style={({ pressed }) => [styles.btn, pressed && { opacity: 0.8 }]}
                  >
                    <Text style={styles.btnText}>Join Shift</Text>
                  </Pressable>
                )}
              </View>
            </>
          )}

          {/* MY SHIFTS SCREEN */}
          {s.screen === 'mine' && (
            <>
              {/* CS-UI12 -> CS-FR11, CS-FR12, CS-FR13, CS-FR14, CS-FR15, CS-FR17, CS-FR18, CS-FR23: Success/error Notice with readable message. */}
              <Notice message={s.message} error={s.error} />

              {/* CS-UI14 -> CS-FR19: Empty My Shifts message and personal list. */}
              {mine.length === 0 && (
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>No personal shifts</Text>
                  <Text style={styles.body}>
                    {person.name} has no booked shifts yet. Browse Weekly Shifts to join one.
                  </Text>
                </View>
              )}

              {/* CS-UI15 -> CS-FR19, CS-NFR01: Personal shift card and Confirmed label. */}
              {mine.map((x) => (
                <View style={styles.card} key={x.id}>
                  <View style={styles.cardTopRow}>
                    <Text style={styles.cardMeta}>
                      {dateLabel(x)} · {x.start}–{x.end}
                    </Text>
                    <View style={[styles.badge, { backgroundColor: colors.successBg }]}>
                      <Text style={[styles.badgeText, { color: colors.success }]}>Confirmed</Text>
                    </View>
                  </View>

                  <Text style={styles.cardTitle}>{x.task}</Text>

                  {/* CS-UI16 -> CS-FR20, CS-FR21, CS-FR22, CS-FR23: Cancellation prompt and Keep / Confirm Cancel actions. */}
                  {s.confirming === x.id ? (
                    <View style={{ gap: 8, paddingTop: 4 }}>
                      <Text style={styles.spotsText}>Cancel this booking?</Text>
                      <View style={styles.btnRow}>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => dispatch({ type: 'dismiss' })}
                          style={[styles.btn, styles.btnSecondary, styles.flex1]}
                        >
                          <Text style={[styles.btnText, { color: colors.text }]}>Keep</Text>
                        </Pressable>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => dispatch({ type: 'cancel' })}
                          style={[styles.btn, styles.btnDanger, styles.flex1]}
                        >
                          <Text style={styles.btnText}>Confirm Cancel</Text>
                        </Pressable>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.btnRow}>
                      {/* CS-UI17 -> CS-FR06, CS-FR20, CS-FR29: Details and Cancel actions in My Shifts. */}
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => dispatch({ type: 'details', id: x.id })}
                        style={[styles.btn, styles.btnSecondary, styles.flex1]}
                      >
                        <Text style={[styles.btnText, { color: colors.text }]}>Details</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => dispatch({ type: 'confirm', id: x.id })}
                        style={[styles.btn, styles.btnDangerOutline, styles.flex1]}
                      >
                        <Text style={[styles.btnText, { color: colors.danger }]}>Cancel</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              ))}
            </>
          )}
        </ScrollView>

        {/* CS-UI18 -> CS-FR19, CS-FR30: Bottom Weekly Shifts and My Shifts tabs with personal count. */}
        <View style={styles.nav}>
          {(['weekly', 'mine'] as const).map((screen) => {
            const active = s.screen === screen;
            return (
              <Pressable
                key={screen}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => dispatch({ type: 'navigate', screen })}
                style={[styles.tab, active && styles.tabActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {screen === 'weekly' ? 'Weekly Shifts' : `My Shifts (${mine.length})`}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}