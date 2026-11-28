export interface TripInput {
  name: string
  startDate: string
  endDate: string
}

export interface TripStopInput {
  cityId: number
  day: number
  note: string
}

export interface TripStop extends TripStopInput {
  id: string
}

export interface Trip extends TripInput {
  id: string
  stops: TripStop[]
  createdAt: string
  updatedAt: string
}
