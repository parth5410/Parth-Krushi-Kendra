# मे. पार्थ कृषी केंद्र (Parth Krushi Kendra) — Node.js + React MVC Architecture

This project converts the original Express + EJS MVC blueprint into a decoupled **Node.js (Express MVC REST API) + React (Vite + Tailwind CSS)** web application while preserving every MVC folder, model, controller, route, store contact constant, brand partner, and the strict **no online pricing / no "दर विचारा"** policy.

## Folder Structure
- `server/src/config/storeConfig.js` — Store phones, WhatsApp, Manegaon (Vairag) address, hours, and WhatsApp URL helper
- `server/src/models/` — `BrandModel.js` (9 authorized brands), `CategoryModel.js` (4 core categories), `ProductModel.js` (16 products with stage-wise dosage guides), `InquiryModel.js` (persistent JSON storage)
- `server/src/controllers/` — `HomeController.js`, `ProductController.js`, `ContactController.js`
- `server/src/routes/` — `apiRoutes.js` (`/api/*`) and `webRoutes.js` (SPA serving for `/`, `/products`, `/products/:slug`, `/contact`)
- `client/src/` — React application with Forest Harvest Tailwind CSS design system (`#F7FBF1`, `#00450D`, `#904D00`, `#C0C9BB`)

## API Endpoints
| Method | Route | Controller Action |
| :--- | :--- | :--- |
| `GET` | `/api/home` | `HomeController.index` |
| `GET` | `/api/products` | `ProductController.listCatalog` (`?category=&brand=&search=`) |
| `GET` | `/api/products/:slug` | `ProductController.showDetail` |
| `GET` | `/api/contact` | `ContactController.showStore` |
| `GET` | `/api/inquiries` | `ContactController.listInquiries` |
| `POST` | `/api/inquiries` | `ContactController.submitInquiry` |
