import { Elysia } from "elysia"
import { openapi } from "@elysiajs/openapi";


const app = new Elysia()
.use(openapi())
// Global Logger
app.onRequest(({ request }) => {
 console.log("📥", request.method, request.url)
 console.log("🕒", new Date().toISOString())
})


app.get("/", () => "Hello Middleware")

app.get(
  "/dashboard",
  () => ({
    message: "Welcome to Dashboard"
  }),
  {
    beforeHandle({ headers, set }) {
      if (!headers.authorization) {
        set.status = 401;
        return {
          success: false,
          message: "Unauthorized"
        };
      }
    }
  }
);


// praktikum 5 beforeHandle
app.get(
  "/admin",
  () => {
    return { stats: 99 }
  },
  {
    beforeHandle({ headers, set }) {
      if (headers.authorization !== "Bearer 123") {
        set.status = 401 // [cite: 312]
        return {
          success: false, // [cite: 314]
          message: "Unauthorized" // [cite: 315]
        }
      }
    }
  }
)

app.listen(3000)

console.log("Server running at http://localhost:3000")