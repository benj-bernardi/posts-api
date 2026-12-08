import request from "supertest";
import app from "../app.js";
import pool from "../database/db.js";

describe("Auth", () => {
    it("should accept valid login", async () => {
        const res = await request(app)
            .post("/users/login")
            .send({
                email: process.env.TEST_USER_EMAIL,
                password: process.env.TEST_USER_PASSWORD
            });
        
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("accessTokenValue");
        expect(res.body).toHaveProperty("refreshTokenValue");
    });

    it("should reject invalid login", async () => {
        const res = await request(app)
            .post("/users/login")
            .send({
                email: "fake@test.com",
                password: "wrong"
            });

        expect(res.statusCode).toBe(401);
        expect(res.body).toHaveProperty("error");
    });
  
    it("should reject invalid login with empty email", async () => {
        const res = await request(app)
            .post("/users/login")
            .send({
                email: "",
                password: "test"
            });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });

    it("should reject login with empty password", async () => {
        const res = await request(app)
        .post("/users/login")
        .send({
            email: "test@example.com",
            password: ""
        });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });

    it("should reject invalid login by missing fields", async () => {
        const res = await request(app)
            .post("/users/login")
            .send({});

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });
});

describe("Register", () => {
    it("should reject invalid email", async () => {
        const res = await request(app)
            .post("/users/register")
            .send({
                name: "fakeName12345",
                email: "fakeemail.com",
                password: "passworD1234"
            });
        
        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });

    it("should reject invalid username", async () => {
        const res = await request(app)
        .post("/users/register")
            .send({
                name: "ab",
                email: "fake@email.com",
                password: "passworD1234"
            });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });

    it("should reject invalid password", async() => { 
        const res = await request(app)
            .post("/users/register")
            .send({
                name: "fakeName12345",
                email: "fake@email.com",
                password: "password"
            });
        
        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error");
    });
});

afterAll(async () => {
    await pool.end();
});