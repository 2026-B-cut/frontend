import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', height: 44, justifyContent: 'space-between' },
  backButton: { alignItems: 'center', height: 44, justifyContent: 'center', width: 44 },
  headerTitle: { color: '#10161F', ...Typography.header },
  headerSpacer: { width: 44 },
  listContent: { flexGrow: 1, paddingTop: 22 },
  item: { borderBottomColor: '#E7ECEE', borderBottomWidth: 1, paddingVertical: 19 },
  itemHeader: { alignItems: 'center', flexDirection: 'row' },
  unreadDot: { backgroundColor: Brand[500], borderRadius: 99, height: 7, marginRight: 8, width: 7 },
  title: { color: '#10161F', flex: 1 },
  priority: { backgroundColor: Brand[50], borderRadius: 6, color: Brand[600], marginLeft: 8, paddingHorizontal: 7, paddingVertical: 4 },
  summary: { color: '#59666B', marginTop: 9 },
  date: { color: '#8A9194', marginTop: 9 },
  message: { color: '#8A9194', paddingTop: 70, textAlign: 'center' },
  emptyState: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  emptyMessage: { color: '#8A9194', textAlign: 'center' },
  loadingMore: { paddingVertical: 18 },
  detailScroll: { flex: 1 },
  detailContent: { paddingBottom: 40, paddingTop: 28 },
  detailTitle: { color: '#10161F', fontWeight: FontWeight.bold, lineHeight: LineHeight.pageTitle },
  detailDate: { color: '#8A9194', marginTop: 10 },
  detailImage: { borderRadius: 14, height: 200, marginTop: 24, width: '100%' },
  detailBody: { color: '#252B30', marginTop: 28 },
  linkButton: { backgroundColor: Brand[50], borderRadius: 12, justifyContent: 'center', marginTop: 26, minHeight: 48, paddingHorizontal: 16 },
  linkText: { color: Brand[600], textAlign: 'center' },
});
