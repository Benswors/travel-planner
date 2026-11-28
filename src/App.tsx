import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import CityDetailsPage from './pages/CityDetailsPage'
import DestinationsPage from './pages/DestinationsPage'
import NotFoundPage from './pages/NotFoundPage'
import SavedPage from './pages/SavedPage'
import TripDetailsPage from './pages/TripDetailsPage'
import TripsPage from './pages/TripsPage'
import TripFormDialog from './components/TripFormDialog'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/destinations" replace />} />
          <Route path="destinations" element={<DestinationsPage />} />
          <Route path="destinations/:cityId" element={<CityDetailsPage />} />
          <Route path="saved" element={<SavedPage />} />
          <Route path="trips" element={<TripsPage />}>
            <Route path="new" element={<TripFormDialog />} />
            <Route path=":tripId/edit" element={<TripFormDialog />} />
          </Route>
          <Route path="trips/:tripId" element={<TripDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
