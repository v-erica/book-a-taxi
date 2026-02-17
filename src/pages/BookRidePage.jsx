import { useState } from "react";
import NavBar from "../components/NavBar";

const initialForm = {
  fullName: "",
  phone: "",
  pickup: "",
  dropoff: "",
  pickupDate: "",
  pickupTime: "",
};

function validate(form) {
  const nextErrors = {};

  if (form.fullName.trim().length < 2) {
    nextErrors.fullName = "Please enter your full name.";
  }

  const digitsOnly = form.phone.replace(/\D/g, "");
  if (digitsOnly.length < 10) {
    nextErrors.phone = "Please enter a valid phone number.";
  }

  if (!form.pickup.trim()) {
    nextErrors.pickup = "Pickup location is required.";
  }

  if (!form.dropoff.trim()) {
    nextErrors.dropoff = "Drop-off location is required.";
  }

  if (
    form.pickup.trim() &&
    form.dropoff.trim() &&
    form.pickup.trim().toLowerCase() === form.dropoff.trim().toLowerCase()
  ) {
    nextErrors.dropoff = "Drop-off must be different from pickup.";
  }

  if (!form.pickupDate) {
    nextErrors.pickupDate = "Please choose a date.";
  }

  if (!form.pickupTime) {
    nextErrors.pickupTime = "Please choose a time.";
  }

  return nextErrors;
}

export default function BookRidePage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSuccess(null);
      return;
    }

    setSuccess(
      `Ride booked for ${form.fullName} on ${form.pickupDate} at ${form.pickupTime}.`,
    );
    setForm(initialForm);
  };

  return (
    <>
      <NavBar />
      <main id="main-content">
        <h2>Book a Ride</h2>
        <img
          className="page-image"
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=80"
          alt="Taxi cab passing through a busy avenue"
        />
        <p>Fill out the form below and we will confirm your ride right away.</p>

        <form className="booking-form" onSubmit={onSubmit} noValidate>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={onChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && (
            <p className="form-error" id="fullName-error" role="alert">
              {errors.fullName}
            </p>
          )}

          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={onChange}
            placeholder="(555) 123-4567"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p className="form-error" id="phone-error" role="alert">
              {errors.phone}
            </p>
          )}

          <label htmlFor="pickup">Pickup Location</label>
          <input
            id="pickup"
            name="pickup"
            required
            autoComplete="street-address"
            value={form.pickup}
            onChange={onChange}
            aria-invalid={Boolean(errors.pickup)}
            aria-describedby={errors.pickup ? "pickup-error" : undefined}
          />
          {errors.pickup && (
            <p className="form-error" id="pickup-error" role="alert">
              {errors.pickup}
            </p>
          )}

          <label htmlFor="dropoff">Drop-off Location</label>
          <input
            id="dropoff"
            name="dropoff"
            required
            value={form.dropoff}
            onChange={onChange}
            aria-invalid={Boolean(errors.dropoff)}
            aria-describedby={errors.dropoff ? "dropoff-error" : undefined}
          />
          {errors.dropoff && (
            <p className="form-error" id="dropoff-error" role="alert">
              {errors.dropoff}
            </p>
          )}

          <label htmlFor="pickupDate">Pickup Date</label>
          <input
            id="pickupDate"
            name="pickupDate"
            type="date"
            required
            value={form.pickupDate}
            onChange={onChange}
            aria-invalid={Boolean(errors.pickupDate)}
            aria-describedby={errors.pickupDate ? "pickupDate-error" : undefined}
          />
          {errors.pickupDate && (
            <p className="form-error" id="pickupDate-error" role="alert">
              {errors.pickupDate}
            </p>
          )}

          <label htmlFor="pickupTime">Pickup Time</label>
          <input
            id="pickupTime"
            name="pickupTime"
            type="time"
            required
            value={form.pickupTime}
            onChange={onChange}
            aria-invalid={Boolean(errors.pickupTime)}
            aria-describedby={errors.pickupTime ? "pickupTime-error" : undefined}
          />
          {errors.pickupTime && (
            <p className="form-error" id="pickupTime-error" role="alert">
              {errors.pickupTime}
            </p>
          )}

          <button type="submit">Confirm Booking</button>
        </form>

        {success && (
          <p className="form-success" role="status" aria-live="polite">
            {success}
          </p>
        )}
      </main>
    </>
  );
}
