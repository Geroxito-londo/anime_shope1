import { RouterProvider } from 'react-router-dom'

import { router } from '@/app/router'
import { QueryProvider } from '@/core/providers/query-provider'

export const App = () => (
  <QueryProvider>
    <RouterProvider router={router} />
  </QueryProvider>
)
