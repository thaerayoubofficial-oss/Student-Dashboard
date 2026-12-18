import {describe, expect, it} from "vitest";
import { SectionTypes } from "../Data/SectionTypes";

const sectionServices = require('../Services/SectionServices');
const sectionSQL = require('../Database/sectionRepository');

describe("Section Services Test", () => {
    it("Creates A Sub Section", async () => {
       const result = await sectionServices.createSubSection(SectionTypes.CLASSES, {
            user_id: 1,
            class_name: "Physics I",
            duration: 60,
            from_time: "09:00:00",
            to_time: "10:00:00",
            frequency: "weekly",
            days: ["Monday"]
        });

        expect(typeof result.id).toBe("number");
    });
});