import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'

const CityDetailsPage = lazy(() => import('./pages/CityDetailsPage'))
const DestinationsPage = lazy(() => import('./pages/DestinationsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const SavedPage = lazy(() => import('./pages/SavedPage'))
const TripDetailsPage = lazy(() => import('./pages/TripDetailsPage'))
const TripsPage = lazy(() => import('./pages/TripsPage'))
const TripFormDialog = lazy(() => import('./components/TripFormDialog'))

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
