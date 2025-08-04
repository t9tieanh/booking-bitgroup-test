import CustomCard from '@/components/common/Card'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { Socket } from 'socket.io-client'
import SOCKET_EVENTS from '@/constants/SocketEvent.constant'

export interface CardItem {
  slot_id: number
  user_id: string
  time_start: Date | string
  time_end: Date | string
  redisBookingKey: string
  slot: {
    name: string
    description?: string
    image?: string
  }
}

const BookingCardItem = ({ cardItem, socket }: { cardItem: CardItem; socket: Socket }) => {
  const handleCancelBooking = () => {
    socket.emit(SOCKET_EVENTS.CANCEL_BOOKING, { bookingId: cardItem.redisBookingKey })
  }

  return (
    <CustomCard
      title={cardItem.slot.name}
      description={cardItem.slot.description || 'No description available'}
      content={
        <div className='flex justify-between items-center'>
          <p className='text-sm text-muted-foreground'>
            Giờ đặt: {format(new Date(cardItem.time_start), 'HH:mm')} - {format(new Date(cardItem.time_end), 'HH:mm')}
          </p>
          <Button onClick={handleCancelBooking}>Hủy đặt</Button>
        </div>
      }
    />
  )
}

export default BookingCardItem
