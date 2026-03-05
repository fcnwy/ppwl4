import { openapi } from "@elysiajs/openapi";
import { Elysia, t } from "elysia";


const app = new Elysia()
.use(openapi())
// Global Logger
app.onRequest(({ request }) => {
 console.log("📥", request.method, request.url)
 console.log("🕒", new Date().toISOString())
})

app.onError(({ code, set }) => {
  if (code === "VALIDATION") {
    set.status = 400; 
    return {
      success: false, 
      error: "Validation Error" 
    };
  }

  if (code === "NOT_FOUND") {
    set.status = 404;
    return {
      message: "Route not found"
    };
  }
  set.status = 500;
  return {
    message: "Internal Server Error"
  };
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

// praktikum 6 afterHandle
app.get(
  "/product",
  () => {
    // Return awal [cite: 346]
    return { id: 1, name: "Laptop" }
  },
  {
    afterHandle({ response }) {
      return {
        success: true,
        Message: "data tersedia",
        data: response
      }
    }
  }
)

// praktikum 7-Custom Validation Error
app.post(
  "/login",
  ({ body }) => {
    return { 
      message: "Login berhasil", 
      data: body 
    };
  },
   // Validasi email (string) & password (min 8) [cite: 399]
    {body: t.Object({
      email: t.String({ format: "email" }), 
      password: t.String({ minLength: 8 })  
    }),
  } 
);


// app.get("/profile", () => ({
//  name: "Nama kamu"
// }))

// app.post(
//  "/register",
//  ({ body }) => body,
//  {
//    body: t.Object({
//      name: t.String({ minLength: 3 }),
//      email: t.String({ format: "email" })
//    })
//  }
// )

app.listen(3000);
console.log("Server running at http://localhost:3000");