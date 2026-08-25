# React Product Availability Checker

This project implements the React UI required by the React Product Availability Checker assignment.

## Backend dependency

The React app is a client of the existing Order Service. It does not modify the Spring Boot services.

Expected backend flow:

React :5173
  -> GET /api/orders/check/{productId}
Order Service :8081
  -> RestClient
Inventory Service :8082

Expected product results:
- P101 -> Product P101 is available
- P102 -> Product P102 is out of stock
- P103 -> Product P103 is available

## Run

From the `inventory-ui` folder:

```bash
npm install
npm run dev
```

Open the URL shown by Vite, normally:

http://localhost:5173

Before testing the React API call, start the existing backend services exactly as provided by Example 1:
- Inventory Service on 8082
- Order Service on 8081

Direct backend test:

http://localhost:8081/api/orders/check/P101

## Important

The uploaded `Assignment2_API_Gateway.zip` is an API Gateway assignment structure (Student Service, Course Service, API Gateway). It is not the structure required for this React assignment, so it has not been mixed into this project. The assignment instructions explicitly require a new Vite React project named `inventory-ui` and say not to change the existing Java services.
