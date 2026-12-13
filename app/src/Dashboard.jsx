import {useEffect, useState} from 'react';

const UPCOMING_LIMIT = 5;

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateFromKey(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(value) {
  return dateFromKey(value).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function timeInMinutes(value) {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatHours(minutes) {
  return (minutes / 60).toLocaleString('vi-VN', {maximumFractionDigits: 1});
}

function DashboardHeading({today}) {
  return (
    <div className="dashboard-heading">
      <div>
        <h2>Tổng quan</h2>
        <p>Tình hình sử dụng phòng họp hôm nay</p>
      </div>
      <span className="dashboard-date">Hôm nay · {formatDate(today)}</span>
    </div>
  );
}

function DashboardState({loading, error, onRetry}) {
  if (loading) {
    return (
      <div className="dashboard-state" role="status">
        <span className="dashboard-spinner" aria-hidden="true" />
        <p>Đang tải dữ liệu tổng quan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-state dashboard-error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn-secondary" onClick={onRetry}>
          Thử tải lại
        </button>
      </div>
    );
  }

  return null;
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const today = dateKey(new Date());

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [roomsResponse, bookingsResponse] = await Promise.all([
          fetch('/api/rooms'),
          fetch('/api/bookings'),
        ]);
        if (!roomsResponse.ok) {
          throw new Error(`Không tải được danh sách phòng (HTTP ${roomsResponse.status}).`);
        }
        if (!bookingsResponse.ok) {
          throw new Error(`Không tải được danh sách lịch (HTTP ${bookingsResponse.status}).`);
        }

        const [rooms, bookings] = await Promise.all([
          roomsResponse.json(),
          bookingsResponse.json(),
        ]);
        if (!Array.isArray(rooms) || !Array.isArray(bookings)) {
          throw new Error('Dữ liệu tổng quan trả về không hợp lệ.');
        }

        if (active) {
          setData({rooms, bookings});
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || 'Không thể tải dữ liệu tổng quan.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();
    return () => {
      active = false;
    };
  }, [retryCount]);

  const nextWeek = dateFromKey(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const nextWeekKey = dateKey(nextWeek);
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  if (!data || loading || error) {
    return (
      <section className="dashboard" aria-label="Tổng quan đặt phòng">
        <DashboardHeading today={today} />
        <DashboardState
          loading={loading}
          error={error}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      </section>
    );
  }

  const {rooms, bookings} = data;
  const todayBookings = bookings.filter((booking) => booking.date === today);
  const ongoingCount = todayBookings.filter((booking) => (
    timeInMinutes(booking.startTime) <= currentMinutes
    && currentMinutes < timeInMinutes(booking.endTime)
  )).length;
  const sevenDayBookings = bookings.filter((booking) => (
    booking.date >= today && booking.date < nextWeekKey
  ));
  const bookedMinutesByRoom = new Map(
    rooms.map((room) => [String(room.id), 0]),
  );

  sevenDayBookings.forEach((booking) => {
    const roomId = String(booking.roomId);
    if (bookedMinutesByRoom.has(roomId)) {
      const duration = timeInMinutes(booking.endTime) - timeInMinutes(booking.startTime);
      bookedMinutesByRoom.set(roomId, bookedMinutesByRoom.get(roomId) + Math.max(duration, 0));
    }
  });

  const upcomingBookings = bookings
    .filter((booking) => (
      booking.date > today
      || (booking.date === today && timeInMinutes(booking.startTime) > currentMinutes)
    ))
    .sort((first, second) => (
      first.date.localeCompare(second.date) || first.startTime.localeCompare(second.startTime)
    ))
    .slice(0, UPCOMING_LIMIT);
  const maxBookedMinutes = Math.max(...bookedMinutesByRoom.values(), 0);

  return (
    <section className="dashboard" aria-label="Tổng quan đặt phòng">
      <DashboardHeading today={today} />

      <div className="dashboard-kpis">
        <article className="dashboard-kpi">
          <span>Tổng số phòng</span>
          <strong>{rooms.length}</strong>
        </article>
        <article className="dashboard-kpi">
          <span>Lịch hôm nay</span>
          <strong>{todayBookings.length}</strong>
        </article>
        <article className="dashboard-kpi">
          <span>Đang diễn ra</span>
          <strong>{ongoingCount}</strong>
        </article>
        <article className="dashboard-kpi">
          <span>Lịch trong 7 ngày</span>
          <strong>{sevenDayBookings.length}</strong>
        </article>
      </div>

      <div className="dashboard-panels">
        <section className="dashboard-panel" aria-labelledby="room-usage-title">
          <div className="dashboard-panel-heading">
            <div>
              <h3 id="room-usage-title">Thời lượng đã đặt theo phòng</h3>
              <p>7 ngày từ hôm nay · giờ đã được đặt</p>
            </div>
          </div>
          {rooms.length === 0 ? (
            <p className="dashboard-empty">Chưa có phòng họp nào.</p>
          ) : sevenDayBookings.length === 0 ? (
            <p className="dashboard-empty">Chưa có lịch đặt trong 7 ngày tới.</p>
          ) : (
            <div className="room-usage-list">
              {rooms.map((room) => {
                const minutes = bookedMinutesByRoom.get(String(room.id)) || 0;
                const width = maxBookedMinutes === 0 ? 0 : (minutes / maxBookedMinutes) * 100;
                return (
                  <div className="room-usage-row" key={room.id}>
                    <span className="room-usage-name">{room.name}</span>
                    <div className="room-usage-track" aria-hidden="true">
                      <span style={{width: `${width}%`}} />
                    </div>
                    <span className="room-usage-hours">{formatHours(minutes)} giờ</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="dashboard-panel" aria-labelledby="upcoming-title">
          <div className="dashboard-panel-heading">
            <div>
              <h3 id="upcoming-title">Lịch sắp tới</h3>
              <p>Các cuộc họp gần nhất</p>
            </div>
          </div>
          {upcomingBookings.length === 0 ? (
            <p className="dashboard-empty">Không có lịch sắp tới.</p>
          ) : (
            <div className="upcoming-list">
              {upcomingBookings.map((booking) => (
                <article className="upcoming-item" key={booking.id}>
                  <div className="upcoming-item-main">
                    <h4>{booking.title}</h4>
                    <p>{booking.roomName}</p>
                  </div>
                  <div className="upcoming-item-time">
                    <time dateTime={`${booking.date}T${booking.startTime}`}>
                      {formatDate(booking.date)}
                    </time>
                    <span>{booking.startTime}–{booking.endTime}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
