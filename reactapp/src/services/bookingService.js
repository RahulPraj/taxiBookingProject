import axios from "axios";

const API_URL = "https://8080-ecefccaacaee335018987bdfddbacaacfbcsix.premiumproject.examly.io/api/bookings";

class BookingService {
  // ✅ Get all bookings
  getAllBookings() {
    return axios.get(API_URL);
  }

  // ✅ Get single booking by _id
  getBookingById(id) {
    return axios.get(`${API_URL}/${id}`);
  }

  // ✅ Create a new booking
  createBooking(data) {
    return axios.post(API_URL, data);
  }

  // ✅ Update existing booking by _id
  updateBooking(id, data) {
    return axios.put(`${API_URL}/${id}`, data);
  }

  // ✅ Delete booking by _id
  deleteBooking(id) {
    return axios.delete(`${API_URL}/${id}`);
  }
}

export default new BookingService();