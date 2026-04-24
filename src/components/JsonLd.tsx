"use client";

type JsonLdData = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdData[] }) {
  return (
    <>
      {data.map((json, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      ))}
    </>
  );
}
