import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Dashboard from './Dashboard.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const TITLES = {
  dashboard: 'Tổng quan',
  rooms: 'Phòng họp',
  book: 'Đặt phòng họp',
  my: 'Lịch của tôi',
};

function App() {
  const [screen, setScreen] = useState('dashboard');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId ?? null);
    setScreen('book');
  };

  return (
    <main className={screen === 'dashboard' ? 'app-container dashboard-container' : 'app-container'}>
      <header className="app-header">
        <h1>{screen === 'dashboard' ? 'Đặt Phòng Họp' : TITLES[screen]}</h1>
        <nav className="app-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={screen === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('dashboard')}
          >
            Tổng quan
          </button>
          <button
            type="button"
            className={screen === 'rooms' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={screen === 'book' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('book')}
          >
            Đặt phòng
          </button>
          <button
            type="button"
            className={screen === 'my' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('my')}
          >
            Lịch của tôi
          </button>
        </nav>
      </header>
      {screen === 'dashboard' && <Dashboard />}
      {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {screen === 'book' && <BookingForm initialRoomId={selectedRoomId} />}
      {screen === 'my' && <MyBookings onBookRoom={() => handleBookRoom()} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
