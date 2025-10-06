import { createContext, useReducer, useContext } from 'react'

const initialState = {
    events: [
        {
            id: 1,
            title: 'Концерт: Рок-група',
            date: '2023-12-15',
            time: '20:00',
            location: 'Велика Арена',
            price: 50,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 64 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 8) + 1,
                number: (i % 8) + 1,
                available: Math.random() > 0.3,
                price: 50,
            })),
        },
        {
            id: 2,
            title: 'Фільм: Герой бойовика',
            date: '2023-12-16',
            time: '19:30',
            location: 'Кіно Сіті',
            price: 12,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 48 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 8) + 1,
                number: (i % 8) + 1,
                available: Math.random() > 0.3,
                price: 12,
            })),
        },
        {
            id: 3,
            title: "Театр: Класична п'єса",
            date: '2023-12-17',
            time: '18:00',
            location: 'Королівський театр',
            price: 35,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 100 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 10) + 1,
                number: (i % 10) + 1,
                available: Math.random() > 0.3,
                price: 35,
            })),
        },
    ],
    selectedEvent: null,
    selectedSeats: [],
    cartItems: [],
    showConfirmation: false,
}

function bookingReducer(state, action) {
    switch (action.type) {
        case 'SELECT_EVENT':
            return { ...state, selectedEvent: action.payload, selectedSeats: [] }
        case 'SELECT_SEAT': {
            const { seat } = action.payload
            const isAlreadySelected = state.selectedSeats.some((s) => s.id === seat.id)
            if (isAlreadySelected) {
                return {
                    ...state,
                    selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id),
                }
            } else if (seat.available) {
                return {
                    ...state,
                    selectedSeats: [...state.selectedSeats, { ...seat, eventId: state.selectedEvent.id }],
                }
            }
            return state
        }
        case 'ADD_TO_CART': {
            if (state.selectedSeats.length === 0) return state
            const newCartItems = state.selectedSeats.map((seat) => ({
                id: `${state.selectedEvent.id}-${seat.id}`,
                eventId: state.selectedEvent.id,
                eventTitle: state.selectedEvent.title,
                seatId: seat.id,
                row: seat.row,
                number: seat.number,
                price: seat.price,
                date: state.selectedEvent.date,
                time: state.selectedEvent.time,
            }))
            return {
                ...state,
                cartItems: [...state.cartItems, ...newCartItems],
                selectedSeats: [],
                selectedEvent: null,
            }
        }
        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cartItems: state.cartItems.filter((item) => item.id !== action.payload),
            }
        case 'CONFIRM_BOOKING':
            return { ...state, showConfirmation: true }
        case 'RESET_BOOKING':
            return { ...state, cartItems: [], showConfirmation: false }
        case 'GO_BACK':
            return { ...state, selectedEvent: null }
        default:
            return state
    }
}

const BookingContext = createContext()

export const BookingProvider = ({ children }) => {
    const [state, dispatch] = useReducer(bookingReducer, initialState)

    return <BookingContext.Provider value={{ state, dispatch }}>{children}</BookingContext.Provider>
}

export const useBooking = () => {
    return useContext(BookingContext)
}
