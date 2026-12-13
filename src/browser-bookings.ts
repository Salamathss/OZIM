import { days, rule, spaces, times, type Booking } from './model'

type NewBooking = Pick<Booking, 'space' | 'age' | 'goal' | 'day' | 'time'> & { accepted: boolean }
type UpdateBooking = Pick<Booking, 'id'> & { status: Exclude<Booking['status'], 'pending'> }
type BookingOperation = ['GET'] | ['POST', NewBooking] | ['PATCH', UpdateBooking]

export type { BookingOperation }
export const browserStorage = import.meta.env.MODE === 'vercel'
const key = 'ozim-demo-bookings'

export async function browserBookings(...operation: BookingOperation) {
  const read = () => JSON.parse(localStorage.getItem(key) ?? '[]') as Booking[]
  if (operation[0] === 'GET') return { bookings: read() }

  const update = () => {
    const bookings = read()
    if (operation[0] === 'POST') {
      const { space, age, goal, day, time, accepted } = operation[1]
      const venue = spaces.find((item) => item.id === space)
      if (
        !venue ||
        ![15, 16, 17].includes(age) ||
        !days().includes(day) ||
        !times.includes(time) ||
        !goal.trim() ||
        goal.length > 140 ||
        (rule(venue, age) !== 0 && !accepted)
      )
        return { error: 400 }
      if (
        bookings.some(
          (booking) =>
            booking.space === space &&
            booking.day === day &&
            booking.time === time &&
            ['pending', 'approved'].includes(booking.status),
        )
      ) {
        return { error: 409 }
      }
      bookings.unshift({
        id: crypto.randomUUID(),
        space,
        age,
        goal: goal.trim(),
        day,
        time,
        status: 'pending',
      })
    } else {
      const { id, status } = operation[1]
      const booking = bookings.find((item) => item.id === id)
      if (
        !booking ||
        (booking.status !== 'pending' && !(booking.status === 'approved' && status === 'cancelled'))
      )
        return { error: 409 }
      booking.status = status
    }
    localStorage.setItem(key, JSON.stringify(bookings))
    return { bookings }
  }

  return navigator.locks ? navigator.locks.request(key, update) : update()
}
