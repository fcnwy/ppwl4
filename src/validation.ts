// praktikum 1 VALIDASI REQUEST BODY 
import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";


const app = new Elysia()
  .use(openapi())
  .post("/request",
    ({ body }) => {
      return {
        message: "Success",
        data: body
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 3 }),
        email: t.String({ format: "email" }),
        age: t.Number({ minimum: 18 })
      })
    }
  )
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);

// praktikum 2 (buat endpoint: GET /products/:id?sort=asc )
// gabungin ambil parameter di url & query string bareng
app.get("products/:id",
  (context) => {return {params:context.params, query: context.query}},
  {
    params: t.Object({
      id: t.Number()
    }),
    query: t.Object({
      sort: t.String({enum: ["asc", "desc"]})
    })
  }
)

// praktikum 3
app.get (
  "stats/",
  () => {
    return {
      total: 100,
      active: 50
    };
  },
  {response: t.Object({
    total: t.Number(),
    active: t.Number()})
  }
)