# मे. पार्थ कृषी केंद्र (Parth Krushi Kendra)

**Node.js (Express MVC Backend) + React (Vite + Tailwind CSS Frontend)** web application built from the official MVC blueprint for **Parth Krushi Kendra, Manegaon (Vairag), Tal. Barshi, Dist. Solapur**.

## Folder Structure

```text
parth-krushi-kendra/
├── package.json
├── docs/
│   └── MVC_ARCHITECTURE.md
├── server/                         # Node.js + Express MVC Backend
│   ├── package.json
│   └── src/
│       ├── app.js                  # Express entry point (API + static React dist)
│       ├── config/
│       │   └── storeConfig.js      # Phones, WhatsApp, Manegaon address, hours
│       ├── models/
│       │   ├── BrandModel.js       # 9 Authorized Brand Partners
│       │   ├── CategoryModel.js    # 4 Core Agri Categories
│       │   ├── ProductModel.js     # 16 Products (No online pricing / No "दर विचारा")
│       │   └── InquiryModel.js     # Farmer inquiries saved to src/data/inquiries.json
│       ├── controllers/
│       │   ├── HomeController.js
│       │   ├── ProductController.js
│       │   └── ContactController.js
│       └── routes/
│           ├── apiRoutes.js        # /api/home, /api/products, /api/contact, /api/inquiries
│           └── webRoutes.js        # SPA routes (/, /products, /products/:slug, /contact)
└── client/                         # React + Vite + Tailwind CSS Frontend
    ├── package.json
    ├── tailwind.config.js          # Forest Harvest design system
    ├── vite.config.js              # Dev proxy /api -> http://localhost:5000
    ├── public/images/              # Store & category images
    └── src/
        ├── App.jsx
        ├── services/api.js
        ├── components/             # Header, Footer, MobileDock, ProductCard, Layout
        └── pages/                  # HomePage, CatalogPage, ProductDetailPage, ContactPage
```

## How to Run Locally

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Development Mode (2 Terminals)
- Terminal 1 (Express MVC API on `http://localhost:5000`):
  ```bash
  npm run dev:server
  ```
- Terminal 2 (React Vite Frontend on `http://localhost:5173`):
  ```bash
  npm run dev:client
  ```

### 3. Production Build (Single Server on `http://localhost:5000`)
```bash
npm run build
npm start
```

## API Endpoints

| Method | Route | Controller Action |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/home` | `HomeController.index` |
| `GET` | `/api/brands` | All 9 authorized brands |
| `GET` | `/api/categories` | All 4 core categories |
| `GET` | `/api/products` | `ProductController.listCatalog` (`?category=&brand=&search=`) |
| `GET` | `/api/products/:slug` | `ProductController.showDetail` |
| `GET` | `/api/contact` | `ContactController.showStore` |
| `GET` | `/api/inquiries` | `ContactController.listInquiries` |
| `POST` | `/api/inquiries` | `ContactController.submitInquiry` (returns pre-filled WhatsApp URL) |

## Replacing Images
Replace any files in `client/public/images/` (`logo.jpg`, `store-exterior.jpg`, `store-interior.jpg`, `cat_fertilizers.jpg`, `cat_seeds.jpg`, `cat_pesticides.jpg`, `cat_sprayer.jpg`) with your actual store photography or official logo emblem.
