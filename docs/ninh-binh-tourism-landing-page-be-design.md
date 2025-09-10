# ninh-binh-tourism-landing-page-be Detail Design

## 1. Overview
- **Purpose:** This document outlines the detailed design for the backend services of the Ninh Binh Tourism Landing Page project.
- **Scope:** Covers the main backend services: Content, Booking, User/Auth, and Notification.

## 2. Internal Components
| Component | Responsibility | Dependencies | Notes |
|---|---|---|---|
| **Content Management** | Handles all CRUD operations for Posts, Categories, and Tours. Provides public APIs for the landing page to fetch content. | Database | Exposes both public (read-only) and admin (write) endpoints. |
| **Booking Management** | Manages the creation and status updates of tour bookings. | Database, Message Broker | Responsible for validating booking requests and publishing events. |
| **User & Auth Management** | Manages administrator accounts and handles authentication (login) for the admin panel. | Database, JWT Library | Generates and validates JWTs for securing admin endpoints. |
| **Notification Service** | Listens for events from the Message Broker and sends notifications via external services. | Message Broker, Email Service | A separate, decoupled service (microservice/lambda) that handles asynchronous communication. |

## 3. API / Interface
- **Endpoints provided by this service:** The backend provides all endpoints listed in the `api-doc.md`. This includes public endpoints for visitors and protected endpoints for administrators.
- **Events consumed/produced:**
  - **Produces:** `booking.created`, `booking.status.updated` events to the message broker.
  - **Consumes:** Listens for incoming HTTP requests from the frontend clients.

## 4. Data Handling
- **Entities used:** All entities defined in the `erd.md` are managed by the backend.
  - `ADMIN_USERS`, `CATEGORIES`, `POSTS`, `TOURS`, `BOOKINGS`, `SUBSCRIBERS`
- **Mapping with DB tables:** A direct mapping is used between the entities and database tables. An ORM (e.g., Prisma, TypeORM, GORM) will be used to manage this mapping.

## 5. Error Handling
- **Typical errors:**
  - **Validation Errors:** Incorrect or missing data in API requests.
  - **Authentication Errors:** Invalid or expired JWTs.
  - **Database Errors:** Connection issues, constraint violations.
  - **External Service Errors:** Failure to send an email via the Email Service.
- **Retry strategy:** For critical external calls (like payment gateways, though not in scope here), a retry mechanism with exponential backoff would be implemented. For email notifications, the retry is handled by the consumer (Notification Service).

## 6. References
- **General docs:** `ninh-binh-tourism-landing-page-docs/common/`
- **Sequence diagrams:** `ninh-binh-tourism-landing-page-docs/common/sequence-general.md`
