import { describe, expect, it } from "vitest";
const authServices = require("../Services/AuthServices");

describe("Authentication Services Test", () => {
    it("Creates A User", async () => {
        const email = `alex-${Date.now()}@gmail.com`;
        const user = await authServices.createUser(
            authServices.userDataInput(
                "Alex",
                "Dubois",
                "University Of Aleppo",
                email,
                "Alex Dubois 123",
                "Alex Dubois 123"
            )
        );

        expect(user).toMatchObject({
            first_name: "Alex",
        });
        expect(user?.id).toEqual(expect.any(Number));
    });
});