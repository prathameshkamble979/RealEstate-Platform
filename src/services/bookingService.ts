import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";

type Booking = Database['public']['Tables']['bookings']['Row'];
type BookingInsert = Database['public']['Tables']['bookings']['Insert'];

export const bookingService = {
  // Fetch all bookings
  async getAllBookings() {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching bookings:", error.message);
      throw error;
    }
    return data;
  },

  // Create a new booking
  async createBooking(booking: {
    full_name: string;               
    contact_number: string;
    bhk_type: string;
    status?: string;
  }) {
    const { data, error } = await supabase
      .from('bookings')
      .insert([
        {
          full_name: booking.full_name,                 
          contact_number: booking.contact_number,
          bhk_type: booking.bhk_type,
          status: booking.status ?? "Pending",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error(
        "Booking insert error:",
        error.message,
        error.details,
        error.hint
      );
      throw error;
    }
    return data;
  },

  // Update booking status
  async updateBookingStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error("Error updating booking:", error.message);
      throw error;
    }
    return data;
  },

  // Delete booking
  async deleteBooking(id: string) {
    const { error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id);

    if (error) {
      console.error("Error deleting booking:", error.message);
      throw error;
    }
  },
};
