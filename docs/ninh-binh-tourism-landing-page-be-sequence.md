# ninh-binh-tourism-landing-page-be Sequence Diagram

## 1. Overview
- **Purpose of ninh-binh-tourism-landing-page-be service:** This document provides detailed sequence diagrams for specific, critical flows handled exclusively by the backend services.

## 2. Diagrams

### Booking Status Update Flow (Admin)

This diagram shows how an admin's action to confirm a booking triggers a notification to the customer.

```mermaid
sequenceDiagram
    participant Admin as "Administrator"
    participant Browser as "Admin Panel (FE)"
    participant Backend as "Backend Service"
    participant DB as "Database"
    participant MessageBroker as "Message Broker"
    participant NotifService as "Notification Service"
    participant EmailService as "External Email Service"

    Admin->>Browser: 1. Clicks 'Confirm' for a booking
    Browser->>Backend: 2. PUT /api/v1/admin/bookings/{id} ({"status": "Confirmed"}, JWT)
    Backend->>DB: 3. UPDATE bookings SET status = 'Confirmed' WHERE id = {id}
    DB-->>Backend: 4. Returns success
    Backend->>MessageBroker: 5. Publish('booking.status.updated', event)
    Backend-->>Browser: 6. HTTP 200 OK
    
    MessageBroker-->>NotifService: 7. Consume('booking.status.updated', event)
    NotifService->>EmailService: 8. Send 'Booking Confirmed' email to customer
    EmailService-->>NotifService: 9. Email sent confirmation
```

## 3. Description

### Booking Status Update Flow Steps
1. **Admin Action:** The administrator finds a "Pending" booking in the admin panel and clicks a button to confirm it.
2. **FE Request:** The frontend sends a `PUT` request to the backend's protected endpoint, including the booking ID and the new status.
3. **DB Update:** The backend authenticates the request, validates the data, and updates the status of the corresponding booking in the database.
4. **DB Confirmation:** The database confirms the update was successful.
5. **Publish Event:** The backend publishes a `booking.status.updated` event to the message broker. The event payload contains the booking details, including the customer's email and the new status.
6. **API Response:** The backend returns a success response to the frontend.
7. **Consume Event:** The Notification Service consumes the event from the message broker.
8. **Send Confirmation Email:** The service uses the information from the event to send a confirmation email to the customer via the external email service.
9. **Email Sent:** The email service confirms the action is complete.
