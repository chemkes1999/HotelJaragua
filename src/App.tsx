import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { HeroSection, QuickSearchPayload } from './components/HeroSection';
import { WelcomeEditorialSection } from './components/WelcomeEditorialSection';
import { SpacesServicesSection } from './components/SpacesServicesSection';
import { RoomsSection } from './components/RoomsSection';
import { RoomDetailModal } from './components/RoomDetailModal';
import { RestaurantSection } from './components/RestaurantSection';
import { ExecutiveSection, CorporateQuotePayload } from './components/ExecutiveSection';
import { StoryValuesSection } from './components/StoryValuesSection';
import { LocationContact } from './components/LocationContact';
import { BookingModal, BookingModalInitialState } from './components/BookingModal';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Room } from './data/hotelData';

export default function App() {
  const [selectedRoomForModal, setSelectedRoomForModal] = useState<Room | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitial, setBookingInitial] = useState<BookingModalInitialState>({
    mode: 'stay',
  });

  const openGeneralBooking = () => {
    setBookingInitial({ mode: 'stay' });
    setBookingOpen(true);
  };

  const openExecutiveBooking = () => {
    setBookingInitial({ mode: 'executive', guests: 12 });
    setBookingOpen(true);
  };

  const handleQuickSearch = (payload: QuickSearchPayload) => {
    setBookingInitial({
      mode: payload.mode,
      checkIn: payload.checkIn,
      checkOut: payload.checkOut,
      guests: payload.guests,
    });
    setBookingOpen(true);
  };

  const handleBookRoom = (room: Room) => {
    setBookingInitial({
      mode: 'stay',
      roomId: room.id,
      guests: Math.min(2, room.maxGuests),
    });
    setBookingOpen(true);
  };

  const handleReserveTable = () => {
    setBookingInitial({
      mode: 'restaurant',
      guests: 2,
    });
    setBookingOpen(true);
  };

  const handleCorporateQuote = (payload: CorporateQuotePayload) => {
    setBookingInitial({
      mode: 'executive',
      guests: payload.attendees,
      corporateFormat: payload.format,
      includeCoffeeBreak: payload.includeCoffeeBreak,
      corporateTotal: payload.estimatedTotal,
    });
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F2F0E8] text-[#132A43]">
        <Navbar onOpenBooking={openGeneralBooking} />

        <main className="flex-1">
          <HeroSection onQuickSearch={handleQuickSearch} />

          <WelcomeEditorialSection onOpenBooking={openGeneralBooking} />

          <SpacesServicesSection
            onBookStay={openGeneralBooking}
            onBookExecutive={openExecutiveBooking}
          />

          <RoomsSection
            onSelectRoomDetails={(room) => setSelectedRoomForModal(room)}
            onBookRoom={handleBookRoom}
          />

          <RestaurantSection onReserveTable={handleReserveTable} />

          <ExecutiveSection onRequestCorporateQuote={handleCorporateQuote} />

          <StoryValuesSection />

          <LocationContact />
        </main>

        <Footer onOpenBooking={openGeneralBooking} />

        <FloatingWhatsApp />

        <RoomDetailModal
          room={selectedRoomForModal}
          onClose={() => setSelectedRoomForModal(null)}
          onBookRoom={handleBookRoom}
        />

        <BookingModal
          open={bookingOpen}
          initialState={bookingInitial}
          onClose={() => setBookingOpen(false)}
        />

        <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
