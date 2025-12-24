import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { RefreshCw,Calendar, Clock, Users, CheckCircle, Settings, Users2 } from 'lucide-react';

export default function BookTable() {
  const [tables, setTables] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState(2);
  const [loading, setLoading] = useState(false);
  const [availableTables, setAvailableTables] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (user) {
      fetchTables();
    }
  }, [user]);

  const fetchTables = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/tables');
      const data = await res.json();
      setTables(data);
    } catch (err) {
      console.error('Error fetching tables:', err);
    }
  };

  const checkAvailability = async () => {
    setLoading(true);
    setAvailableTables([]);
    
    try {
      const res = await fetch(
        `http://localhost:5000/api/tables/available?date=${date}&time=${time}&guests=${guests}`
      );
      const data = await res.json();
      
      if (res.ok) {
        setAvailableTables(data);
      } else {
        alert(data.msg || 'No tables available');
      }
    } catch (err) {
      alert('Network error. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const bookTable = async (tableId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first');
        return;
      }

      const res = await fetch('http://localhost:5000/api/reservations/book', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          tableId,
          dateTime: `${date}T${time}:00`,
          guests
        })
      });

      const data = await res.json();
      
      if (res.ok) {
        alert(`Table ${tables.find(t => t._id === tableId)?.number} booked for ${guests} guests!`);
        setAvailableTables([]);
        fetchTables();
      } else {
        alert(data.msg || 'Booking failed');
      }
    } catch (err) {
      alert('Booking error. Please try again.');
      console.error(err);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-4">
            Book a Table
          </h1>
          <p className="text-xl text-gray-600">Reserve your perfect table</p>
          
          {/* Admin Extra */}
          {isAdmin && (
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href="/admin" 
                className="inline-flex items-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 shadow-lg transition-all"
              >
                <Settings size={20} />
                <span>Manage Tables</span>
              </a>
              <button 
                onClick={fetchTables}
                className="inline-flex items-center space-x-2 bg-gray-100 text-gray-800 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                <RefreshCw size={20} />
                <span>Refresh Tables</span>
              </button>
            </div>
          )}
        </div>

        {/* Booking Form - Responsive */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-semibold mb-3 flex items-center text-gray-700">
                <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-orange-200 focus:border-orange-500 transition-all"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-3 flex items-center text-gray-700">
                <Clock className="w-4 h-4 mr-2 text-orange-500" />
                Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-orange-200 focus:border-orange-500 transition-all"
              >
                <option>17:00</option>
                <option>18:00</option>
                <option>19:00</option>
                <option>20:00</option>
                <option>21:00</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-3 flex items-center text-gray-700">
                <Users className="w-4 h-4 mr-2 text-orange-500" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-orange-200 focus:border-orange-500 transition-all"
              >
                {[1,2,3,4,5,6,8,10].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col sm:items-end">
              <button
                onClick={checkAvailability}
                disabled={loading}
                className="w-full sm:w-auto flex-1 sm:flex-none bg-orange-500 hover:bg-orange-600 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center space-x-3 text-lg"
              >
                <CheckCircle size={22} />
                <span>{loading ? 'Checking...' : 'Check Availability'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results - Responsive */}
        {availableTables.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-emerald-800 mb-2">Available Tables</h2>
                <p className="text-emerald-700">{availableTables.length} tables perfect for {guests} guests</p>
              </div>
              {isAdmin && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users2 size={16} />
                  <span>Admin view: All tables shown</span>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableTables.map(table => (
                <div key={table._id} className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 p-6 sm:p-8 rounded-2xl hover:shadow-2xl hover:border-emerald-300 transition-all group">
                  <div className="text-4xl mb-4 mx-auto">🍽️</div>
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 text-center">
                    Table {table.number}
                  </div>
                  <div className="text-2xl font-bold text-emerald-700 mb-4 text-center">
                    {table.capacity} seats
                  </div>
                  <div className="text-emerald-800 mb-8 text-center text-lg font-semibold bg-emerald-100 px-4 py-2 rounded-xl inline-block">
                    Perfect match for {guests} guests
                  </div>
                  <button
                    onClick={() => bookTable(table._id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-8 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 text-lg flex items-center justify-center space-x-3"
                  >
                    <CheckCircle size={24} />
                    <span>Book Now</span>
                  </button>
                  
                  {/* Admin Extra: Quick Edit */}
                  {isAdmin && (
                    <div className="mt-4 pt-4 border-t border-emerald-200">
                      <button className="w-full text-emerald-700 hover:text-emerald-900 bg-emerald-100 hover:bg-emerald-200 py-2 px-4 rounded-xl font-medium transition-all text-sm flex items-center justify-center space-x-2">
                        <Settings size={16} />
                        <span>Quick Edit</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results
        {availableTables.length === 0 && !loading && (
          <div className="bg-white rounded-2xl shadow-xl p-12 sm:p-16 text-center">
            <div className="text-6xl mb-6 mx-auto">😔</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No tables available</h3>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Try different date, time, or fewer guests. Check back soon!
            </p>
            <button 
              onClick={() => {
                setDate(new Date().toISOString().split('T')[0]);
                setTime('18:00');
                setGuests(2);
                setAvailableTables([]);
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all text-lg"
            >
              Reset & Try Again
            </button>
          </div>
        )} */}
      </div>
    </div>
  );
}
