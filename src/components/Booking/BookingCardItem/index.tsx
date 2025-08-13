/* eslint-disable import/named */
import CustomCard from '@/components/common/Card'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { Socket } from 'socket.io-client'
import SOCKET_EVENTS from '@/constants/SocketEvent.constant'
import { MdDelete, MdPayments } from 'react-icons/md'
import bookingService from '@/services/booking.service'
import { toast } from 'react-toastify'
import Countdown from 'react-countdown'

export interface CardItem {
  slot_id: number
  user_id: string
  time_start: Date | string
  time_end: Date | string
  redisBookingKey: string
  ttl: number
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

  const handlePayment = async () => {
    try {
      const data = await bookingService.payBooking({
        redisBookingKey: cardItem.redisBookingKey,
        payment_method: 'vnpay',
        ipnUrl: 'https://bf394310a69a.ngrok-free.app/api/booking/vnpay/ipn'
      })

      if (!data.result.payUrl) {
        toast.error('Payment URL not found')
        return
      }
      window.location.href = data.result.payUrl
    } catch (error: any) {
      toast.error(`Payment failed: ${error.message}`)
      return
    }
  }

  return (
    <CustomCard
      title={cardItem.slot.name}
      description={cardItem.slot.description || 'No description available'}
      content={
        <div className='flex justify-between items-center'>
          <div>
            <p className='text-sm text-muted-foreground'>
              Giờ đặt: {format(new Date(cardItem.time_start), 'HH:mm')} - {format(new Date(cardItem.time_end), 'HH:mm')}
            </p>
            <p className='text-sm text-muted-foreground'>
              Thời gian còn lại: <Countdown date={Date.now() + cardItem.ttl * 1000} /> giây
            </p>
          </div>
          <div className='flex gap-2'>
            <Button onClick={handleCancelBooking}>
              <MdDelete />
            </Button>
            <Button className='bg-blue-600' onClick={handlePayment}>
              <MdPayments />
            </Button>
          </div>
        </div>
      }
    />
  )
}

export default BookingCardItem
