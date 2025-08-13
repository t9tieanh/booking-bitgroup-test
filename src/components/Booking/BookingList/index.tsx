import { useEffect, useRef, useState } from 'react'
import BookingButton, { SlotAvaiable } from '../BookingButton'
import { io, Socket } from 'socket.io-client'
import SOCKET_EVENTS from '@/constants/SocketEvent.constant'
import CustomCard from '@/components/common/Card'
import BookingCardItem, { CardItem } from '../BookingCardItem'
import { toast } from 'react-toastify'

const BookingList = () => {
  const socketRef: React.MutableRefObject<Socket | null> = useRef(null)
  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijk4N2Y2YWU4IiwiZW1haWwiOiJtYW5od3VkYXlAZ21haWwuY29tIiwicGhvbmVOdW1iZXIiOm51bGwsIm5hbWUiOiJN4bqhbmggTmd1eeG7hW4iLCJqdGkiOiI5ODA1ZmJkOC01M2Q4LTQyN2ItYjE3Yi1kMjQwN2EwMGI4MGQiLCJhdmF0YXIiOiJodHRwczovL2xoMy5nb29nbGV1c2VyY29udGVudC5jb20vYS9BQ2c4b2NLb3Z3aWk3ZHJ3bFRqaVJhdVNGWk4zT3RKaWQ1S3FYX25la0tDTWNtd1dzeXdIb1E9czk2LWMiLCJyb2xlcyI6W3sicmVzb3VyY2VfdHlwZSI6bnVsbCwicmVzb3VyY2VfaWQiOm51bGwsInJvbGUiOiJVU0VSIn1dLCJpYXQiOjE3NTQ5MDcyNTgsImV4cCI6MTc1NDkxNDQ1OH0.bG7Ac7JEVi3BMCMrzXEuq-ojioD7w2HjlszR9Du8yAQ'
  const host = 'http://localhost:8000/booking'

  const [slots, setSlots] = useState<SlotAvaiable[]>([])
  const [cardItems, setCardItems] = useState<CardItem[]>([])

  const slotId = 1
  const date = new Date('2025-07-30T14:30:00')

  useEffect(() => {
    socketRef.current = io(host, {
      auth: {
        token: accessToken
      },
    })

    socketRef.current.on(SOCKET_EVENTS.CONNECT, () => {
      // Join vào lớp học
      socketRef.current?.emit(SOCKET_EVENTS.JOIN_BOOKING, slotId, date)
    })

    socketRef.current.on(SOCKET_EVENTS.ERROR, (err) => {
      console.error(err)
    })

    // initial data
    socketRef.current.on(SOCKET_EVENTS.INIT_DATA, (data) => {
      setSlots(data.result.slotAvaiables)
    })

    // update booking -> listen lock
    socketRef.current.on(SOCKET_EVENTS.UPDATE_BOOKING, (data) => {
      //data.result.timeRanges
      const timeRangesSet = new Set(data.result.timeRanges)
      setSlots((prevSlots) => {
        return prevSlots.map((slot) => {
          // Kiểm tra nếu timeRange của slot có trong Set
          return {
            ...slot,
            isAvaiable: !timeRangesSet.has(slot.timeRange)
          }
        })
      })
    })

    // get booking card
    socketRef.current.on(SOCKET_EVENTS.UPDATE_SELF_BOOKING, (data) => {
      // Handle the booking card data here
      console.log('Booking card data:', data)
      setCardItems(data.result)
      // You can update the state or perform any other actions with the booking card data
    })

    // handle booking error
    socketRef.current.on(SOCKET_EVENTS.BOOKING_ERROR, (error) => {
      toast.error(`Booking error: ${error.message}`)
    })

    //handle successful booking
    socketRef.current.on(SOCKET_EVENTS.BOOKING_SUCCESS, (data) => {
      toast.success(`Booking successful: ${data.message}`)
    })
  }, [])

  return (
    <div className='booking-list h-96 mt-10'>
      <div className='grid grid-cols-7 gap-4'>
        <div className='col-span-5'>
          <div className='container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
            {slots?.map((slot, index) => (
              <BookingButton key={index} slot={slot} socket={socketRef.current} currentDate={date} slotId={slotId} />
            ))}
          </div>
        </div>
        <div className='col-span-2 container h-[600px] overflow-y-auto'>
          <CustomCard
            title='Giỏ vé của bạn'
            description='Danh sách vé đã chọn'
            content={
              cardItems.length > 0 ? (
                cardItems.map(
                  (item) =>
                    item && <BookingCardItem key={item.slot_id} cardItem={item} socket={socketRef.current as Socket} />,
                )
              ) : (
                <div className='text-sm text-center'>Chưa có vé nào được chọn</div>
              )
            }
          />
        </div>
      </div>
    </div>
  )
}

export default BookingList
