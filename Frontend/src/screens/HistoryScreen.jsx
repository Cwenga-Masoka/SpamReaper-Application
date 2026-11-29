import HistoryCard from '../components/HistoryCard'
import { NO_HISTORY_ITEMS } from '../constants/history'
import { useFetch } from '../hooks/useFetch'
import { fetchHistory } from '../services/api'

function HistoryScreen() {
  const { data: historyItems, isLoading, hasError } = useFetch(
    fetchHistory,
    NO_HISTORY_ITEMS,
  )

  if (isLoading) {
    return <p>Loading history...</p>
  }

  if (hasError) {
    return <p>Could not load history.</p>
  }

  return (
    <>
      {historyItems.map((item) => (
        <HistoryCard key={item.id} item={item} />
      ))}
    </>
  )
}

export default HistoryScreen