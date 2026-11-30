import { NextResponse } from "next/server";

// GitHub owner and repository names only use these characters. Anything else
// in the path is rejected before it reaches the HTML templates or the proxy.
const NAME_PATTERN = /^[A-Za-z0-9._-]{1,100}$/;

export function isValidRepoName(name: string): boolean {
  return NAME_PATTERN.test(name) && name !== "." && name !== "..";
}

export function invalidRepoResponse(): NextResponse {
  return new NextResponse("Not found", { status: 404, headers: { "Content-Type": "text/plain" } });
}

// Serializes a value for an inline <script> without allowing it to close the tag.
export function toScriptLiteral(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
