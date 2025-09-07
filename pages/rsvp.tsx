// pages/rsvp.tsx
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function RSVPPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [guest, setGuest] = useState(null);
  const [rsvps, setRsvps] = useState([]);
  const [events, setEvents] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  async function handleLogin() {
    const { data: guestData } = await supabase
      .from("guests")
      .select("id")
      .eq("first_name", firstName)
      .eq("last_name", lastName)
      .single();

    if (!guestData) return alert("Guest not found");
    setGuest(guestData);

    const { data: allEvents } = await supabase.from("events").select();
    const { data: guestRsvps } = await supabase
      .from("rsvps")
      .select("*, event:events(*)")
      .eq("guest_id", guestData.id);

    setEvents(allEvents || []);
    setRsvps(
      (guestRsvps || []).map(r => ({
        event_id: r.event_id,
        response: r.response,
      }))
    );
  }

  function getResponse(eventId) {
    return rsvps.find(r => r.event_id === eventId)?.response || "";
  }

  function updateResponse(eventId, response) {
    setRsvps(prev => {
      const existing = prev.find(r => r.event_id === eventId);
      if (existing) {
        return prev.map(r => r.event_id === eventId ? { ...r, response } : r);
      } else {
        return [...prev, { event_id: eventId, response }];
      }
    });
  }

  async function handleSubmit() {
    await Promise.all(
      rsvps.map(async rsvp => {
        await supabase.from("rsvps").upsert({
          guest_id: guest.id,
          event_id: rsvp.event_id,
          response: rsvp.response,
        });
      })
    );
    setSubmitted(true);
  }

  if (!guest) {
    return (
      <div className="font-serif bg-[#fdfbf7] min-h-screen text-[#6a5a4f] flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold text-[#c58b6a] mb-6">RSVP</h1>
        <input
          className="border p-2 mb-2"
          placeholder="First Name"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />
        <input
          className="border p-2 mb-4"
          placeholder="Last Name"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="bg-[#c58b6a] text-white px-4 py-2 rounded"
        >
          Find My Invitation
        </button>
      </div>
    );
  }

  return (
    <div className="font-serif bg-[#fdfbf7] min-h-screen text-[#6a5a4f] p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-[#c58b6a] mb-6">Welcome, {firstName}!</h1>

      {events.map(event => (
        <div key={event.id} className="mb-6">
          <h2 className="text-xl font-semibold text-[#c58b6a]">{event.name}</h2>
          <p className="text-[#8c8179] mb-2">{event.description || ""}</p>
          <div className="space-x-4">
            {["attending", "not_attending", "maybe"].map(resp => (
              <label key={resp} className="inline-flex items-center">
                <input
                  type="radio"
                  name={`event-${event.id}`}
                  checked={getResponse(event.id) === resp}
                  onChange={() => updateResponse(event.id, resp)}
                  className="mr-2"
                />
                {resp.replace("_", " ")}
              </label>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="bg-[#c58b6a] text-white px-4 py-2 rounded"
      >
        Submit RSVP
      </button>

      {submitted && <p className="mt-4 text-green-600">Thank you for your response!</p>}
    </div>
  );
}
