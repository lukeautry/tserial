import { RootValue } from "../src/common/types";
import { renderImports } from "../src/render/render-imports";

// Exercise Windows path resolution even when the tests run on Linux.
jest.mock("path", () => jest.requireActual("path").win32);

describe("renderImports", () => {
  const user: RootValue = {
    id: 1,
    name: "User",
    type: "string",
    filePath: "C:\\project\\types\\names\\user.ts"
  };

  it("uses forward slashes for nested modules", () => {
    const imports = renderImports({
      expectedOutputPath: "C:\\project\\output.ts",
      values: [user],
      deno: false
    });

    expect(imports.trim()).toBe("import { User } from './types/names/user';");
  });

  it("keeps the parent directory and extension for Deno", () => {
    const imports = renderImports({
      expectedOutputPath: "C:\\project\\types\\generated\\output.ts",
      values: [user],
      deno: true
    });

    expect(imports.trim()).toBe("import { User } from '../names/user.ts';");
  });
});
