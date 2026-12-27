import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { sendInquiry } from "@/app/contact/actions";
import { initialContactState } from "@/content/contact";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const valid = {
  name: "Ana Cruz",
  email: "ana@example.com",
  company: "",
  type: "Partnership",
  message: "I would like to discuss a partnership.",
};

function submit(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return sendInquiry(initialContactState, data);
}

let log: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_FROM_EMAIL", "site@example.com");
  vi.stubEnv("CONTACT_TO_EMAIL", "inbox@example.com");
  send.mockReset().mockResolvedValue({ data: { id: "1" }, error: null });
  log = vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  log.mockRestore();
});

test("sends a valid inquiry with the visitor as reply-to", async () => {
  expect((await submit(valid)).status).toBe("sent");
  expect(send).toHaveBeenCalledOnce();
  expect(send.mock.calls[0][0]).toMatchObject({
    from: "site@example.com",
    to: "inbox@example.com",
    replyTo: "ana@example.com",
    subject: "Partnership from Ana Cruz",
  });
  expect(send.mock.calls[0][0].text).toContain(valid.message);
});

test("accepts a custom project inquiry", async () => {
  expect((await submit({ ...valid, type: "Custom project" })).status).toBe("sent");
  expect(send.mock.calls[0][0].subject).toBe("Custom project from Ana Cruz");
});

test("reports each invalid field and keeps what was typed", async () => {
  const state = await submit({ ...valid, name: "  ", email: "nope", type: "Other", message: "Hi" });
  expect(state.status).toBe("invalid");
  expect(Object.keys(state.errors).sort()).toEqual(["email", "message", "name", "type"]);
  expect(state.values.email).toBe("nope");
  expect(send).not.toHaveBeenCalled();
});

test("rejects missing fields and overlong messages", async () => {
  expect((await submit({})).status).toBe("invalid");
  expect((await submit({ ...valid, message: "a".repeat(5001) })).status).toBe("invalid");
});

test("removes line breaks from the subject", async () => {
  await submit({ ...valid, name: "Ana\r\nBcc: x@example.com" });
  expect(send.mock.calls[0][0].subject).toBe("Partnership from Ana Bcc: x@example.com");
});

test("silently drops messages that fill the hidden field", async () => {
  expect((await submit({ ...valid, website: "spam" })).status).toBe("sent");
  expect(send).not.toHaveBeenCalled();
});

test.each([
  ["Resend returns an error", () => send.mockResolvedValue({ data: null, error: { name: "validation_error" } })],
  ["Resend cannot be reached", () => send.mockRejectedValue(new Error("offline"))],
  ["settings are missing", () => vi.stubEnv("RESEND_API_KEY", "")],
])("keeps the text and never logs it when %s", async (_case, arrange) => {
  arrange();
  const state = await submit(valid);
  expect(state).toMatchObject({ status: "failed", values: valid });
  expect(JSON.stringify(log.mock.calls)).not.toMatch(/ana|partnership\./i);
});
