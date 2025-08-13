import axios from '@/utils/customAxios.utils'

class BookingService {
  async payBooking({
    redisBookingKey,
    payment_method,
    ipnUrl,
  }: {
    redisBookingKey: string
    payment_method?: string
    ipnUrl?: string
  }): Promise<any> {
    try {
      const response = await axios.post('/booking/vnpay/create', { redisBookingKey, payment_method, ipnUrl })
      return response.data
    } catch (error: any) {
      throw new Error(`Payment failed: ${error.message}`)
    }
  }
}

export default new BookingService()
