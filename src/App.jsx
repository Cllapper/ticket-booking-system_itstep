import { useBooking } from './context/BookingContext'
import EventList from './components/EventList'
import SeatSelection from './components/SeatSelection'
import Cart from './components/Cart'
import BookingConfirmation from './components/BookingConfirmation'

function App() {
    const { state, dispatch } = useBooking()
    const { events, selectedEvent, selectedSeats, cartItems, showConfirmation } = state

    const handleEventSelect = (event) => dispatch({ type: 'SELECT_EVENT', payload: event })
    const handleSeatSelect = (seat) => dispatch({ type: 'SELECT_SEAT', payload: { seat } })
    const addToCart = () => dispatch({ type: 'ADD_TO_CART' })
    const removeFromCart = (itemId) => dispatch({ type: 'REMOVE_FROM_CART', payload: itemId })
    const confirmBooking = () => dispatch({ type: 'CONFIRM_BOOKING' })
    const resetBooking = () => dispatch({ type: 'RESET_BOOKING' })
    const goBack = () => dispatch({ type: 'GO_BACK' })

    return (
        <div className="app">
            <header>
                <h1>Система бронювання квитків</h1>
            </header>

            <main>
                {!selectedEvent && !showConfirmation && (
                    <EventList events={events} onEventSelect={handleEventSelect} />
                )}

                {selectedEvent && !showConfirmation && (
                    <SeatSelection
                        event={selectedEvent}
                        selectedSeats={selectedSeats}
                        onSeatSelect={handleSeatSelect}
                        onBack={goBack}
                        onAddToCart={addToCart}
                        canAddToCart={selectedSeats.length > 0}
                    />
                )}

                {cartItems.length > 0 && !showConfirmation && (
                    <Cart items={cartItems} onRemoveItem={removeFromCart} onConfirmBooking={confirmBooking} />
                )}

                {showConfirmation && <BookingConfirmation items={cartItems} onNewBooking={resetBooking} />}
            </main>
        </div>
    )
}

export default App
