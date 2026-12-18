import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Link } from 'expo-router';

type Task = {
  id: number;
  title: string;
  detail: string;
  priority: 'High Priority' | 'Medium' | 'Low';
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Submit Mobile App Project',
    detail: 'School • 5:00 PM • Assignment 4',
    priority: 'High Priority',
  },
  {
    id: 2,
    title: 'Grocery Run & Dinner',
    detail: 'Shopping • 7:00 PM • Organic Market',
    priority: 'Medium',
  },
  {
    id: 3,
    title: 'Read Chapter 5: Systems Architecture',
    detail: 'Reading • 8:00 PM • 45 mins',
    priority: 'Low',
  },
];

const colors = {
  background: '#faf8ff',
  white: '#ffffff',
  primary: '#4f46e5',
  primaryDark: '#4338ca',
  text: '#0f172a',
  muted: '#64748b',
  border: '#e2e8f0',
  soft: '#f8fafc',
  rose: '#e11d48',
};

function AppLink({
  href,
  children,
  style,
}: {
  href: '/tasks' | '/calendar' | '/statistics' | '/login' | '/about' | '/';
  children: React.ReactNode;
  style?: any;
}) {
  return (
    <Link href={href} asChild>
      <Pressable style={StyleSheet.flatten(style)}>{children}</Pressable>
    </Link>
  );
}

function NavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: '/tasks' | '/calendar' | '/statistics' | '/';
  icon: string;
  label: string;
  active?: boolean;
}) {
  return (
    <AppLink
      href={href}
      style={[styles.navItem, active ? styles.navItemActive : undefined]}
    >
      <Text style={[styles.navIcon, active ? styles.whiteText : undefined]}>
        {icon}
      </Text>
      <Text style={[styles.navText, active ? styles.whiteText : undefined]}>
        {label}
      </Text>
    </AppLink>
  );
}

function SectionTitle({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionIcon}>{icon}</Text>
      <Text style={styles.sectionHeading}>{children}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const compact = width < 850;
  const [tasks, setTasks] = useState(initialTasks);
  const [completed, setCompleted] = useState<number[]>([]);
  const [alertVisible, setAlertVisible] = useState(true);
  const [search, setSearch] = useState('');

  const visibleTasks = tasks.filter((task) =>
    `${task.title} ${task.detail}`.toLowerCase().includes(search.toLowerCase()),
  );

  function toggleTask(id: number) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((taskId) => taskId !== id)
        : [...current, id],
    );
  }

  return (
    <View style={styles.app}>
      {!compact && (
        <View style={styles.sidebar}>
          <View>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>✓</Text>
              </View>
              <Text style={styles.brandName}>TaskMate</Text>
            </View>

            <View style={styles.workspace}>
              <View style={styles.workspaceLetter}>
                <Text style={styles.workspaceLetterText}>W</Text>
              </View>
              <View style={styles.flexOne}>
                <Text style={styles.workspaceTitle}>Personal Space</Text>
                <Text style={styles.workspaceSubtitle}>12 active tasks</Text>
              </View>
              <Text style={styles.chevrons}>⌃⌄</Text>
            </View>

            <View style={styles.navList}>
              <NavItem href="/" icon="▦" label="Dashboard" active />
              <NavItem href="/tasks" icon="☑" label="My Tasks" />
              <NavItem href="/calendar" icon="▦" label="Calendar" />
              <NavItem href="/statistics" icon="▥" label="Statistics" />
            </View>
          </View>

          <View style={styles.profileRow}>
            <Image
              accessibilityLabel="Alex Miller avatar"
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
              }}
              style={styles.avatar}
            />
            <View style={styles.flexOne}>
              <Text style={styles.profileName}>Alex Miller</Text>
              <Text style={styles.profileEmail}>alex@taskmate.io</Text>
            </View>
            <AppLink href="/login" style={styles.logoutLink}>
              <Text style={styles.logoutText}>↪</Text>
            </AppLink>
          </View>
        </View>
      )}

      <View style={styles.mainColumn}>
        <View style={[styles.topBar, compact && styles.topBarCompact]}>
          <View style={[styles.searchWrap, compact && styles.searchWrapCompact]}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              accessibilityLabel="Search tasks, projects, notes"
              placeholder="Search tasks, projects, notes..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>
          {!compact && (
            <View style={styles.topBarActions}>
              <Text style={styles.dateText}>▦  Thu, Oct 24</Text>
              <Pressable accessibilityLabel="Notifications" style={styles.bellButton}>
                <Text style={styles.bellText}>♧</Text>
                <View style={styles.notificationDot} />
              </Pressable>
              <AppLink href="/tasks" style={styles.newTaskButton}>
                <Text style={styles.newTaskButtonText}>＋ New Task</Text>
              </AppLink>
            </View>
          )}
          {compact && (
            <AppLink href="/tasks" style={styles.newTaskButtonCompact}>
              <Text style={styles.newTaskButtonText}>＋</Text>
            </AppLink>
          )}
        </View>

        <ScrollView
          style={styles.contentScroll}
          contentContainerStyle={[
            styles.contentContainer,
            compact && styles.contentContainerCompact,
          ]}
        >
          <View style={styles.dashboardContent}>
            <View style={[styles.greetingRow, compact && styles.greetingRowCompact]}>
              <View style={styles.flexOne}>
                <Text style={styles.greeting}>Good morning, Alex 👋</Text>
                <Text style={styles.greetingSubtitle}>
                  You have <Text style={styles.boldDark}>3 tasks due today</Text> and{' '}
                  <Text style={styles.overdueText}>1 overdue</Text>.
                </Text>
              </View>
              <View style={styles.weatherPill}>
                <Text style={styles.weatherText}>☀  Campus, 68°F</Text>
              </View>
            </View>

            <View style={[styles.heroCard, compact && styles.heroCardCompact]}>
              <View style={styles.heroTextColumn}>
                <View style={styles.focusPill}>
                  <Text style={styles.focusPillText}>⚡  TODAY'S FOCUS • Daily Target</Text>
                </View>
                <Text style={styles.heroHeading}>Sprint to the Finish</Text>
                <Text style={styles.heroDescription}>
                  5 of 8 tasks completed. Keep up the momentum to hit your daily productivity benchmark.
                </Text>
                <View style={styles.heroBottomRow}>
                  <Text style={styles.heroTag}>● 3 Remaining</Text>
                  <Text style={styles.heroOverdueTag}>● 1 Overdue</Text>
                  <AppLink href="/tasks" style={styles.focusButton}>
                    <Text style={styles.focusButtonText}>Enter Focus Mode</Text>
                  </AppLink>
                </View>
              </View>
              <View style={styles.progressRing}>
                <Text style={styles.progressPercent}>62%</Text>
                <Text style={styles.progressLabel}>DONE</Text>
              </View>
            </View>

            {alertVisible && (
              <View style={[styles.alertBar, compact && styles.alertBarCompact]}>
                <View style={styles.alertInfo}>
                  <View style={styles.alertIconBox}>
                    <Text style={styles.alertIcon}>!</Text>
                  </View>
                  <View style={styles.flexOne}>
                    <Text style={styles.alertTitle}>Prepare Quarterly Budget</Text>
                    <Text style={styles.alertSubtitle}>
                      Due Yesterday, 4:00 PM • Finance & Accounting
                    </Text>
                  </View>
                </View>
                <View style={styles.alertActions}>
                  <Pressable onPress={() => setAlertVisible(false)} style={styles.dismissButton}>
                    <Text style={styles.dismissText}>Dismiss</Text>
                  </Pressable>
                  <AppLink href="/tasks" style={styles.rescheduleButton}>
                    <Text style={styles.rescheduleText}>Reschedule</Text>
                  </AppLink>
                </View>
              </View>
            )}

            <View style={[styles.columns, compact && styles.columnsCompact]}>
              <View style={[styles.taskPanel, !compact && styles.taskPanelWide]}>
                <View style={styles.panelHeader}>
                  <SectionTitle icon="☑">Important Today</SectionTitle>
                  <Text style={styles.taskCount}>{visibleTasks.length} tasks</Text>
                </View>
                <View style={styles.taskList}>
                  {visibleTasks.map((task) => {
                    const isDone = completed.includes(task.id);
                    const priorityStyle =
                      task.priority === 'High Priority'
                        ? styles.priorityHigh
                        : task.priority === 'Medium'
                        ? styles.priorityMedium
                        : styles.priorityLow;
                    return (
                      <Pressable
                        key={task.id}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: isDone }}
                        onPress={() => toggleTask(task.id)}
                        style={styles.taskItem}
                      >
                        <View style={[styles.checkbox, isDone && styles.checkboxChecked]}>
                          {isDone && <Text style={styles.checkboxTick}>✓</Text>}
                        </View>
                        <View style={styles.taskCopy}>
                          <Text style={[styles.taskTitle, isDone && styles.taskTitleDone]}>
                            {task.title}
                          </Text>
                          <Text style={styles.taskDetail}>{task.detail}</Text>
                        </View>
                        <View style={[styles.priorityPill, priorityStyle]}>
                          <Text
                            style={[
                              styles.priorityText,
                              task.priority === 'High Priority'
                                ? styles.priorityHighText
                                : task.priority === 'Medium'
                                ? styles.priorityMediumText
                                : styles.priorityLowText,
                            ]}
                          >
                            {task.priority}
                          </Text>
                        </View>
                      </Pressable>
                    );
                  })}
                  {visibleTasks.length === 0 && (
                    <Text style={styles.noResults}>No tasks match your search.</Text>
                  )}
                </View>
              </View>

              <View style={styles.rightRail}>
                <View style={styles.schedulePanel}>
                  <View style={styles.panelHeader}>
                    <SectionTitle icon="◷">Upcoming Schedule</SectionTitle>
                    <AppLink href="/calendar" style={styles.viewAllLink}>
                      <Text style={styles.viewAllText}>View All</Text>
                    </AppLink>
                  </View>
                  <View style={styles.scheduleList}>
                    <View style={styles.scheduleItem}>
                      <Text style={styles.scheduleTitle}>Dentist Appointment</Text>
                      <Text style={styles.scheduleDetail}>Tomorrow • 10:30 AM</Text>
                    </View>
                    <View style={[styles.scheduleItem, styles.scheduleItemMuted]}>
                      <Text style={styles.scheduleTitle}>Team Design Sync</Text>
                      <Text style={styles.scheduleDetail}>Friday • 2:00 PM</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.streakPanel}>
                  <View style={styles.streakLeft}>
                    <View style={styles.flameBox}>
                      <Text style={styles.flame}>♨</Text>
                    </View>
                    <View>
                      <Text style={styles.streakTitle}>4-Day Streak!</Text>
                      <Text style={styles.streakSubtitle}>Completed daily goals</Text>
                    </View>
                  </View>
                  <Text style={styles.streakCount}>x4</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background,
    minHeight: '100%',
  },
  sidebar: {
    width: 256,
    backgroundColor: colors.white,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    padding: 20,
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 8,
    marginBottom: 28,
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  brandMarkText: { color: colors.white, fontSize: 22, fontWeight: '800' },
  brandName: { color: colors.text, fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  workspace: {
    padding: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  workspaceLetter: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workspaceLetterText: { color: '#4338ca', fontWeight: '800', fontSize: 12 },
  workspaceTitle: { fontSize: 12, fontWeight: '800', color: colors.text },
  workspaceSubtitle: { fontSize: 10, color: colors.muted, marginTop: 3 },
  chevrons: { color: '#94a3b8', fontSize: 15 },
  flexOne: { flex: 1 },
  navList: { gap: 5 },
  navItem: {
    minHeight: 42,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  navItemActive: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  navIcon: { fontSize: 17, color: '#64748b', width: 20, textAlign: 'center' },
  navText: { color: '#475569', fontSize: 13, fontWeight: '700' },
  whiteText: { color: colors.white },
  profileRow: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#e2e8f0' },
  profileName: { fontSize: 12, fontWeight: '800', color: colors.text },
  profileEmail: { fontSize: 10, color: '#94a3b8', marginTop: 3 },
  logoutLink: { padding: 6 },
  logoutText: { color: '#94a3b8', fontSize: 20 },
  mainColumn: { flex: 1, minWidth: 0 },
  topBar: {
    minHeight: 64,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  topBarCompact: { paddingHorizontal: 14 },
  searchWrap: {
    width: 380,
    maxWidth: '55%',
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchWrapCompact: { flex: 1, maxWidth: 'none', width: undefined },
  searchIcon: { color: '#94a3b8', fontSize: 22, marginRight: 8 },
  searchInput: { flex: 1, color: colors.text, fontSize: 12, paddingVertical: 8, outlineStyle: 'none' as any },
  topBarActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  dateText: { fontSize: 12, color: colors.muted, fontWeight: '600' },
  bellButton: { padding: 8, position: 'relative' },
  bellText: { fontSize: 18, color: colors.muted },
  notificationDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#f43f5e',
  },
  newTaskButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 11,
  },
  newTaskButtonCompact: {
    backgroundColor: colors.primary,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
  },
  newTaskButtonText: { color: colors.white, fontSize: 12, fontWeight: '800' },
  contentScroll: { flex: 1 },
  contentContainer: { padding: 28, paddingBottom: 40 },
  contentContainerCompact: { padding: 14, paddingBottom: 28 },
  dashboardContent: { width: '100%', maxWidth: 1152, alignSelf: 'center', gap: 22 },
  greetingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  greetingRowCompact: { flexDirection: 'column', alignItems: 'flex-start' },
  greeting: { color: colors.text, fontSize: 25, fontWeight: '800', letterSpacing: -0.7 },
  greetingSubtitle: { color: colors.muted, fontSize: 12, marginTop: 5 },
  boldDark: { color: '#1e293b', fontWeight: '800' },
  overdueText: { color: colors.rose, fontWeight: '800' },
  weatherPill: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fde68a',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  weatherText: { color: '#b45309', fontSize: 11, fontWeight: '700' },
  heroCard: {
    backgroundColor: '#4f46e5',
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
    shadowColor: colors.primary,
    shadowOpacity: 0.16,
    shadowRadius: 14,
  },
  heroCardCompact: { flexDirection: 'column', alignItems: 'flex-start', padding: 18 },
  heroTextColumn: { flex: 1, gap: 12, minWidth: 0 },
  focusPill: { alignSelf: 'flex-start', backgroundColor: '#6259e9', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 6 },
  focusPillText: { color: colors.white, fontSize: 10, fontWeight: '800' },
  heroHeading: { color: colors.white, fontSize: 24, fontWeight: '800', marginTop: 3 },
  heroDescription: { color: '#e0e7ff', fontSize: 12, lineHeight: 19, maxWidth: 460, marginTop: 3 },
  heroBottomRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 6 },
  heroTag: { color: colors.white, fontSize: 10, backgroundColor: '#6259e9', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 8 },
  heroOverdueTag: { color: '#ffe4e6', fontSize: 10, backgroundColor: '#be456b', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 8 },
  focusButton: { backgroundColor: colors.white, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  focusButtonText: { color: '#4338ca', fontSize: 10, fontWeight: '800' },
  progressRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    borderColor: '#818cf8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercent: { color: colors.white, fontSize: 26, fontWeight: '800' },
  progressLabel: { color: '#c7d2fe', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  alertBar: {
    padding: 15,
    backgroundColor: '#fff1f2',
    borderColor: '#fecdd3',
    borderWidth: 1,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  alertBarCompact: { flexDirection: 'column', alignItems: 'stretch' },
  alertInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  alertIconBox: { width: 36, height: 36, borderRadius: 11, backgroundColor: '#ffe4e6', alignItems: 'center', justifyContent: 'center' },
  alertIcon: { color: colors.rose, fontSize: 20, fontWeight: '900' },
  alertTitle: { color: '#881337', fontSize: 12, fontWeight: '800' },
  alertSubtitle: { color: '#e11d48', fontSize: 10, marginTop: 4 },
  alertActions: { flexDirection: 'row', alignItems: 'center', gap: 7, justifyContent: 'flex-end' },
  dismissButton: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  dismissText: { color: '#be123c', fontSize: 11, fontWeight: '600' },
  rescheduleButton: { backgroundColor: '#e11d48', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  rescheduleText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  columns: { flexDirection: 'row', alignItems: 'flex-start', gap: 22 },
  columnsCompact: { flexDirection: 'column' },
  taskPanel: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.white,
    borderRadius: 18,
    borderColor: colors.border,
    borderWidth: 1,
    padding: 20,
  },
  taskPanelWide: { flex: 2 },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 12,
    marginBottom: 14,
    gap: 8,
  },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  sectionIcon: { color: colors.primary, fontSize: 17 },
  sectionHeading: { color: colors.text, fontSize: 13, fontWeight: '800' },
  taskCount: { color: '#94a3b8', fontSize: 11 },
  taskList: { gap: 10 },
  taskItem: {
    backgroundColor: '#f8fafc',
    borderColor: '#f1f5f9',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: { width: 17, height: 17, borderRadius: 5, borderColor: '#cbd5e1', borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
  checkboxTick: { color: colors.white, fontSize: 12, fontWeight: '900' },
  taskCopy: { flex: 1, minWidth: 0 },
  taskTitle: { color: colors.text, fontSize: 11, fontWeight: '800' },
  taskTitleDone: { textDecorationLine: 'line-through', color: '#94a3b8' },
  taskDetail: { color: '#94a3b8', fontSize: 10, marginTop: 5 },
  priorityPill: { borderRadius: 5, paddingHorizontal: 7, paddingVertical: 5, maxWidth: 100 },
  priorityText: { fontSize: 9, fontWeight: '800' },
  priorityHigh: { backgroundColor: '#fff1f2' },
  priorityMedium: { backgroundColor: '#fffbeb' },
  priorityLow: { backgroundColor: '#ecfdf5' },
  priorityHighText: { color: '#e11d48' },
  priorityMediumText: { color: '#b45309' },
  priorityLowText: { color: '#047857' },
  noResults: { color: colors.muted, fontSize: 12, paddingVertical: 16 },
  rightRail: { flex: 1, minWidth: 0, gap: 20 },
  schedulePanel: { backgroundColor: colors.white, borderRadius: 18, borderColor: colors.border, borderWidth: 1, padding: 18 },
  viewAllLink: { padding: 4 },
  viewAllText: { color: colors.primary, fontSize: 10, fontWeight: '800' },
  scheduleList: { gap: 17, paddingTop: 2 },
  scheduleItem: { borderLeftWidth: 2, borderLeftColor: colors.primary, paddingLeft: 12, paddingVertical: 2 },
  scheduleItemMuted: { borderLeftColor: '#cbd5e1' },
  scheduleTitle: { color: colors.text, fontSize: 11, fontWeight: '800' },
  scheduleDetail: { color: '#94a3b8', fontSize: 10, marginTop: 5 },
  streakPanel: { backgroundColor: colors.white, borderRadius: 18, borderColor: colors.border, borderWidth: 1, padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  streakLeft: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  flameBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#fffbeb', alignItems: 'center', justifyContent: 'center' },
  flame: { color: '#d97706', fontSize: 23 },
  streakTitle: { color: colors.text, fontSize: 11, fontWeight: '800' },
  streakSubtitle: { color: '#94a3b8', fontSize: 10, marginTop: 4 },
  streakCount: { color: '#d97706', fontSize: 17, fontWeight: '900' },
});
