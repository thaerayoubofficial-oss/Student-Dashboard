import { describe, expect, it, vi } from "vitest";
const authServices = require("../Services/AuthServices");

describe("Authentication Services Test", () => {
    it("Creates A User", async () => {
        const email = `alex@gmail.com`;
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

    it("Gets A User", async () => {
        const user = await authServices.getUser("email", "alex@gmail.com");
            expect(user).toMatchObject({
            first_name: "Alex",
        });
        expect(user?.id).toEqual(expect.any(Number));
    });

    it("Edits A User", async () => {
        
    });
});