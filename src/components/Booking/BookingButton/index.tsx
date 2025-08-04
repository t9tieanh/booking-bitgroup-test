import { Button } from '@/components/ui/button'
import './style.scss'
import { Socket } from 'socket.io-client/build/esm/socket'
import SOCKET_EVENTS from '@/constants/SocketEvent.constant'

export interface SlotAvaiable {
  price: number
  isAvaiable: boolean
  timeRange: string // e.g. '14h30-15h'
  timeStart: Date
  timeEnd: Date
}

const BookingButton = ({
  slot,
  socket,
  currentDate,
  slotId
}: {
  slot: SlotAvaiable
  socket: Socket | null
  currentDate: Date
  slotId: number
}) => {
  const handleBooking = () => {
    if (socket) {
      const startTime = new Date(slot.timeStart)
      const endTime = new Date(slot.timeEnd)

      const start = new Date(currentDate)
      start.setHours(startTime.getHours(), startTime.getMinutes(), 0, 0)

      const end = new Date(currentDate)
      end.setHours(endTime.getHours(), endTime.getMinutes(), 0, 0)

      socket.emit(SOCKET_EVENTS.BOOKING, { slot_id: slotId, time_start: start, time_end: end })
    }
  }

  return (
    <Button className={`booking-button ${!slot.isAvaiable ? 'not-available' : ''}`} onClick={handleBooking}>
      {slot.timeRange} - price: {slot.price} VND
    </Button>
  )
}

export default BookingButton
