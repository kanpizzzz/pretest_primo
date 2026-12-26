import {describe, it, expect} from "vitest";
import {merge} from "./merge";

describe("merge", () => {
    it("works on a basic non-negative integer case", () => {
        expect(merge([1, 2], [5, 8], [4, 0])).toEqual([0, 1, 2, 4, 5, 8]);
    });
    it("works on a basic negative integer case", () => {
        expect(merge([-4, -3], [-111, -5], [-1, -2])).toEqual([-111, -5, -4, -3, -2, -1]);
    });
    it("works on a mixed integer case", () => {
        expect(merge([-4, -3, 0], [5, 8], [12, 3, 0, -1, -2])).toEqual([-4, -3, -2, -1, 0, 0, 3, 5, 8, 12]);
    });
    it("works on duplicate integers", () => {
        expect(merge([1, 2], [1, 8], [1, 1, 0])).toEqual([0, 1, 1, 1, 1, 2, 8]);
        expect(merge([-1, -1, 2], [-1, 8], [8, 0, -1])).toEqual([-1, -1, -1, -1, 0, 2, 8, 8]);
    });
    it("works on empty collections", () =>{
        expect(merge([], [], [])).toEqual([]);
        expect(merge([], [1, 3, 5], [])).toEqual([1, 3, 5]);
        expect(merge([2, 4], [], [])).toEqual([2, 4]);
        expect(merge([], [], [9, 6, 1])).toEqual([1, 6, 9]);
        expect(merge([1, 5], [], [4, 2])).toEqual([1, 2, 4, 5]);
    });
    it("works on single-element collections", () =>{
        expect(merge([5], [2], [-8])).toEqual([-8, 2, 5]);
        expect(merge([0], [0], [0])).toEqual([0, 0, 0]);
    });
});