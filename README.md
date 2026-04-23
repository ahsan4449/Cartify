# 🌿 GreenRoot — Organic E-Commerce Platform

> A full-stack e-commerce application for premium organic products, built with Spring Boot, React.js, and MySQL.

**Author:** Ahsan  
**Version:** 1.0.0

---

## 📸 Features

- **User Authentication** — JWT-based registration, login, and profile management
- **Product Catalog** — Browse products by categories with full-text search
- **Shopping Cart** — Add, update, remove items with real-time totals
- **Order Management** — Place orders with shipping address and track order status
- **Admin Dashboard** — Inventory control, order management, and revenue stats
- **Responsive UI** — Mobile-first design with Tailwind CSS
- **Data Seeding** — Pre-populated categories and sample organic products

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Spring Boot 3.2.5, Spring Security, Spring Data JPA |
| **Frontend** | React 18, Vite 5, Tailwind CSS 3.4 |
| **Database** | MySQL 8 |
| **Auth** | JWT (jjwt 0.12.5) |
| **State** | Zustand |
| **HTTP Client** | Axios |
| **Routing** | React Router v6 |

---

## 📂 Project Structure

```
Cartify/
├── greenroot-platform/          # Spring Boot Backend
│   ├── src/main/java/com/ahsan/greenroot/
│   │   ├── foundation/          # Config, JWT, DTOs, Exceptions
│   │   ├── identity/            # User auth (domain, access, logic, gateway)
│   │   ├── catalog/             # Products & categories
│   │   ├── basket/              # Shopping cart
│   │   └── fulfillment/         # Orders & checkout
│   └── src/main/resources/
│       ├── application.properties
│       └── schema.sql
│
├── greenroot-ui/                # React Frontend
│   ├── src/
│   │   ├── api/                 # Axios client
│   │   ├── stores/              # Zustand state stores
│   │   ├── composables/         # Reusable UI components
│   │   └── views/               # Page components
│   │       └── admin/           # Admin pages
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **JDK 17+**
- **Node.js 18+**
- **MySQL Server 8+**
- **pnpm** (package manager)

### 1. Database Setup

```sql
CREATE DATABASE greenroot_db;
```

Or run the provided schema:

```bash
mysql -u root -p < greenroot-platform/src/main/resources/schema.sql
```

> **Note:** Hibernate auto-creates tables via `ddl-auto=update`, so manual schema execution is optional.

### 2. Backend Setup

```bash
cd greenroot-platform

# Update MySQL credentials in src/main/resources/application.properties
# spring.datasource.username=your-username
# spring.datasource.password=your-password

# Build and run
./mvnw spring-boot:run
```

The backend starts at **http://localhost:8080**

### 3. Frontend Setup

```bash
cd greenroot-ui

# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

The frontend starts at **http://localhost:5173**

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@greenroot.com | admin123 |
| **Customer** | customer@greenroot.com | customer123 |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT |
| GET | `/api/auth/profile` | Get current user profile |
| PUT | `/api/auth/profile` | Update profile |

### Catalog
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/catalog/products` | List all products |
| GET | `/api/catalog/products/{id}` | Get product by ID |
| GET | `/api/catalog/products/search?q=` | Search products |
| GET | `/api/catalog/products/category/{id}` | Products by category |
| GET | `/api/catalog/categories` | List all categories |
| POST | `/api/catalog/products` | Create product (Admin) |
| PUT | `/api/catalog/products/{id}` | Update product (Admin) |
| DELETE | `/api/catalog/products/{id}` | Delete product (Admin) |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/basket` | Get user's cart |
| POST | `/api/basket/items` | Add item to cart |
| PUT | `/api/basket/items/{id}` | Update item quantity |
| DELETE | `/api/basket/items/{id}` | Remove item from cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/fulfillment/checkout` | Place order |
| GET | `/api/fulfillment/orders` | Get user's orders |
| GET | `/api/fulfillment/admin/orders` | All orders (Admin) |
| PUT | `/api/fulfillment/admin/orders/{id}` | Update order status (Admin) |

---

## 🎨 Design System

- **Colors:** Custom organic palette (Leaf green, Bark brown, Earth orange)
- **Typography:** Inter (body), Outfit (headings)
- **Animations:** Fade-in, slide-up, scale-in, floating elements
- **Components:** Glassmorphism navbar, gradient cards, pill badges

---

## 📄 License

This project is created by **Ahsan** for educational and portfolio purposes.

---

<p align="center">
  Crafted with 💚 by <strong>Ahsan</strong>
</p>
