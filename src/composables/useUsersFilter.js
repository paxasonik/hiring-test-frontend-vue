import { computed, ref, toValue } from 'vue'
import { STATUS_FILTER_ALL } from '../constants/userStatus.js'

export function useUsersFilter(users) {
  const searchQuery = ref('')
  const statusFilter = ref(STATUS_FILTER_ALL)

  const visibleUsers = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return toValue(users).filter((user) => {
      const matchesStatus =
        statusFilter.value === STATUS_FILTER_ALL || user.status === statusFilter.value
      const matchesQuery =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)

      return matchesStatus && matchesQuery
    })
  })

  return { searchQuery, statusFilter, visibleUsers }
}
