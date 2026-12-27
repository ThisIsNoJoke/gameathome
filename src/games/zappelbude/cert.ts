// src/games/zappelbude/cert.ts — Selbst unterschriebenes Zertifikat ohne openssl, das fehlt in Termux von Haus aus.
// Baut die nötigen ASN.1-Felder (X.509 v3) von Hand; Schlüssel und Unterschrift macht node:crypto.
import { generateKeyPairSync, randomBytes, sign } from "node:crypto";

const tlv = (tag: number, ...parts: Uint8Array[]): Buffer => {
  const body = Buffer.concat(parts), n = body.length;
  return Buffer.concat([Buffer.from(n < 128 ? [tag, n] : n < 256 ? [tag, 0x81, n] : [tag, 0x82, n >> 8, n & 255]), body]);
};
const seq = (...p: Uint8Array[]) => tlv(0x30, ...p);
const oid = (hex: string) => tlv(0x06, Buffer.from(hex, "hex"));
const text = (s: string) => tlv(0x0c, Buffer.from(s));
const time = (d: Date) => tlv(0x17, Buffer.from(d.toISOString().replace(/[-:T]/g, "").slice(2, 14) + "Z"));
const TRUE = Buffer.from([0x01, 0x01, 0xff]);

export function selfSigned(days: number, now = Date.now()): { key: string; cert: string } {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const algorithm = seq(oid("2a8648ce3d040302")); // ecdsa-with-SHA256
  const name = seq(tlv(0x31, seq(oid("550403"), text("gameathome"))));
  const serial = randomBytes(16);
  serial[0] = (serial[0] & 0x7f) | 0x40; // positiv und ohne führende Null
  const extension = (id: string, value: Uint8Array, critical = false) => seq(oid(id), ...(critical ? [TRUE] : []), tlv(0x04, value));
  const tbs = seq(
    tlv(0xa0, tlv(0x02, Buffer.from([2]))), tlv(0x02, serial), algorithm, name,
    seq(time(new Date(now - 24 * 3600_000)), time(new Date(now + days * 24 * 3600_000))), // ein Tag Luft für falsch gehende Uhren
    name, publicKey.export({ type: "spki", format: "der" }),
    tlv(0xa3, seq(
      extension("551d13", seq(), true), // keine Zertifizierungsstelle
      extension("551d0f", tlv(0x03, Buffer.from([7, 0x80])), true), // nur unterschreiben
      extension("551d25", seq(oid("2b06010505070301"))), // Server
      extension("551d11", seq(tlv(0x82, Buffer.from("gameathome.local")))),
    )),
  );
  const der = seq(tbs, algorithm, tlv(0x03, Buffer.from([0]), sign("sha256", tbs, privateKey)));
  return { key: privateKey.export({ type: "pkcs8", format: "pem" }) as string, cert: `-----BEGIN CERTIFICATE-----\n${der.toString("base64").replace(/.{64}(?=.)/g, "$&\n")}\n-----END CERTIFICATE-----\n` };
}
