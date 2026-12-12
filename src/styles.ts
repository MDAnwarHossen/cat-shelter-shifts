import { Platform, StyleSheet } from 'react-native';

export const colors = {
  brand: '#1E4D43',
  brandDark: '#14362F',
  brandTint: '#EBF3F1',
  headerBg: '#1E293B',
  headerBadge: '#0F172A',
  headerSubtle: '#CBD5E1',
  bg: '#F4F6F8',
  surface: '#FFFFFF',
  surfaceSubtle: '#F8FAFC',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  success: '#15803D',
  successBg: '#DCFCE7',
  danger: '#B91C1C',
  dangerBg: '#FEE2E2',
  warn: '#92400E',
  warnBg: '#FEF3C7',
  warnBorder: '#FDE68A',
};

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.headerBg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  // Header
  header: {
    backgroundColor: colors.headerBg,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  brandLabel: {
    color: colors.headerSubtle,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  title: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  dateChip: {
    backgroundColor: colors.headerBadge,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  dateChipText: {
    color: colors.headerSubtle,
    fontSize: 12,
    fontWeight: '600',
  },

  // Content area
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },

  // Persona Bar
  personaBar: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 10,
  },
  personaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  personaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.brandTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.brand,
    fontSize: 15,
    fontWeight: '700',
  },
  personaName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  personaSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 1,
  },
  switchBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceSubtle,
  },
  switchBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  personaDropdown: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
    gap: 6,
  },
  personaOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: colors.surfaceSubtle,
  },
  personaOptionActive: {
    backgroundColor: colors.brandTint,
    borderWidth: 1,
    borderColor: colors.brand,
  },
  personaOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  personaOptionCheck: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.brand,
  },

  // Coordinator summary strip
  summaryStrip: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  summaryStat: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  // Filter Pills
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 2,
  },
  pillGroup: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  pillActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  pillTextActive: {
    color: colors.surface,
  },
  countText: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },

  // Shift Cards
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: { elevation: 1 },
    }),
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardMeta: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  spotsText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  linkText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.brand,
  },

  // Badges
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },

  // Details Screen
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.brand,
  },
  detailTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: colors.text,
  },
  section: {
    gap: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: colors.textMuted,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    gap: 12,
  },
  kvKey: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  kvVal: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },

  // Alerts & Callouts
  calloutWarn: {
    backgroundColor: colors.warnBg,
    borderWidth: 1,
    borderColor: colors.warnBorder,
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  calloutTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.warn,
  },
  calloutBody: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.warn,
  },
  notice: {
    fontSize: 14,
    fontWeight: '600',
    padding: 12,
    borderRadius: 10,
  },

  // Buttons
  btn: {
    minHeight: 46,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.brand,
  },
  btnSecondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  btnDanger: {
    backgroundColor: colors.danger,
  },
  btnDangerOutline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.surface,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  flex1: {
    flex: 1,
  },

  // Bottom Navigation
  nav: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 2,
  },
  tab: {
    flex: 1,
    minHeight: 54,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: 'transparent',
  },
  tabActive: {
    borderTopColor: colors.brand,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
  },
  tabTextActive: {
    color: colors.brand,
    fontWeight: '700',
  },
});