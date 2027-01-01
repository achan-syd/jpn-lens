import {HistoryNavigation} from '../HistoryNavigation/HistoryNavigation';

export function TabBar() {
  return (
    <div className="tab-bar">
      <span className="tab">Search</span>
      <HistoryNavigation />
    </div>
  );
}
