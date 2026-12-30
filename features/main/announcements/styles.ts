import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', height: 44, justifyContent: 'space-between' },
  backButton: { alignItems: 'center', height: 44, justifyContent: 'center', width: 44 },
  headerTitle: { color: '#10161F', ...Typography.header },
  headerSpacer: { width: 44 },
  listContent: { flexGrow: 1, paddingTop: Spacing[22] },
  item: { borderBottomColor: '#E7ECEE', borderBottomWidth: 1, paddingVertical: Spacing[19] },
  itemHeader: { alignItems: 'center', flexDirection: 'row' },
  unreadDot: { backgroundColor: Brand[500], borderRadius: Radius.unreadDot, height: 7, marginRight: Spacing.xs, width: 7 },
  title: { color: '#10161F', flex: 1 },
  priority: { backgroundColor: Brand[50], borderRadius: Radius.badge, color: Brand[600], marginLeft: Spacing.xs, paddingHorizontal: Spacing.badgeHorizontal, paddingVertical: Spacing.xxs },
  summary: { color: '#59666B', marginTop: Spacing[9] },
  date: { color: '#8A9194', marginTop: Spacing[9] },
  message: { color: '#8A9194', paddingTop: Spacing.announcementMessageTop, textAlign: 'center' },
  emptyState: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  emptyMessage: { color: '#8A9194', textAlign: 'center' },
  loadingMore: { paddingVertical: Spacing[18] },
  detailScroll: { flex: 1 },
  detailContent: { paddingBottom: Spacing.xxxl, paddingTop: Spacing[28] },
  detailTitle: { color: '#10161F', fontWeight: FontWeight.bold, lineHeight: LineHeight.pageTitle },
  detailDate: { color: '#8A9194', marginTop: Spacing[10] },
  detailImage: { borderRadius: Radius.mdPlus, height: 200, marginTop: Spacing.xl, width: '100%' },
  detailBody: { color: '#252B30', marginTop: Spacing[28] },
  linkButton: { backgroundColor: Brand[50], borderRadius: Radius.md, justifyContent: 'center', marginTop: Spacing.sectionTop, minHeight: 48, paddingHorizontal: Spacing.buttonHorizontal },
  linkText: { color: Brand[600], textAlign: 'center' },
});
