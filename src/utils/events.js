/**
 * This file contains functions for handling events related to the message broker.
 * In a production environment, this would use a proper message broker like Kafka or RabbitMQ.
 * For simplicity in this demo, we're mocking these functions and just logging to the console.
 */

/**
 * Sends a 'booking.created' event to the message broker
 * @param {Object} data - Booking data to be included in the event
 */
const sendBookingCreatedEvent = async (data) => {
  const event = {
    eventId: generateUUID(),
    eventType: 'booking.created',
    timestamp: new Date().toISOString(),
    payload: data
  };
  
  console.log('EVENT PUBLISHED: booking.created', event);
  
  // In a real implementation, you would publish to a message broker here
  // await messageBroker.publish('booking.created', event);
  
  // For demo purposes, simulate sending an email directly
  await mockSendEmail(
    data.customerEmail,
    'Your Booking Request Received',
    `Thank you, ${data.customerName}! Your booking request for the "${data.tour.name}" tour on ${formatDate(data.bookingDate)} has been received. We will review your request and confirm it soon.`
  );
  
  // Also send notification to admin
  await mockSendEmail(
    process.env.EMAIL_FROM,
    'New Booking Request',
    `A new booking (ID: ${data.bookingId}) has been received for the "${data.tour.name}" tour from ${data.customerName} (${data.customerEmail}).`
  );
  
  return event;
};

/**
 * Sends a 'booking.status.updated' event to the message broker
 * @param {Object} data - Booking update data to be included in the event
 */
const sendBookingStatusUpdatedEvent = async (data) => {
  const event = {
    eventId: generateUUID(),
    eventType: 'booking.status.updated',
    timestamp: new Date().toISOString(),
    payload: data
  };
  
  console.log('EVENT PUBLISHED: booking.status.updated', event);
  
  // In a real implementation, you would publish to a message broker here
  // await messageBroker.publish('booking.status.updated', event);
  
  // For demo purposes, simulate sending an email directly
  if (data.newStatus === 'Confirmed') {
    await mockSendEmail(
      data.customerEmail,
      'Your Booking Has Been Confirmed',
      `Great news! Your booking for the "${data.tourName}" tour has been confirmed. Please arrive 15 minutes before the scheduled departure time.`
    );
  } else if (data.newStatus === 'Cancelled') {
    await mockSendEmail(
      data.customerEmail,
      'Your Booking Has Been Cancelled',
      `We regret to inform you that your booking for the "${data.tourName}" tour has been cancelled. Please contact us if you have any questions.`
    );
  }
  
  return event;
};

/**
 * Mock function to simulate sending an email
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} message - Email body
 */
const mockSendEmail = async (to, subject, message) => {
  console.log(`MOCK EMAIL SENT:
    To: ${to}
    Subject: ${subject}
    Message: ${message}
  `);
  
  // In a real implementation, you would send an actual email here
  // await emailService.send(to, subject, message);
  
  return true;
};

/**
 * Helper function to generate a UUID
 * @returns {string} UUID
 */
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Format a date for display
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

module.exports = {
  sendBookingCreatedEvent,
  sendBookingStatusUpdatedEvent
};