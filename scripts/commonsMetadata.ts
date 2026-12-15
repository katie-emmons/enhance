type MetadataField = {
  value: string;
};

type ImageMetadata = Record<string, MetadataField>;

type CommonsResponse = {
  query?: {
    pages?: {
      title: string;
      imageinfo?: {
        extmetadata?: ImageMetadata;
      }[];
    }[];
  };
  error?: {
    info: string;
  };
};

function cleanText(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalize(value: string): string {
  return cleanText(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/©/g, "")
    .replace(/[\s-]+/g, " ")
    .trim();
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchMetadata(sourceUrl: string) {
  const url = new URL(sourceUrl);

  const filename = decodeURIComponent(
    url.pathname.replace("/wiki/", "")
  );

  const params = new URLSearchParams({
    action: "query",
    titles: filename,
    prop: "imageinfo",
    iiprop: "extmetadata",
    redirects: "1",
    format: "json",
    formatversion: "2",
    maxlag: "5",
  });

  const response = await fetch(
    `https://commons.wikimedia.org/w/api.php?${params}`,
    {
      headers: {
        "User-Agent":
          "EnhanceImageVerifier/1.0 (https://github.com/katie-emmons/enhance)",
      },
      signal: AbortSignal.timeout(30_000),
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = (await response.json()) as CommonsResponse;

  if (data.error) {
    throw new Error(data.error.info);
  }

  const page = data.query?.pages?.[0];
  const metadata = page?.imageinfo?.[0]?.extmetadata;

  if (!metadata) {
    throw new Error("No image metadata found");
  }

  return {
    filePageTitle: page?.title ?? "",
    title: cleanText(metadata.ObjectName?.value ?? ""),
    author: cleanText(metadata.Artist?.value ?? ""),
    license: cleanText(
      metadata.LicenseShortName?.value ?? ""
    ),
    licenseUrl: metadata.LicenseUrl?.value ?? "",
    credit: cleanText(metadata.Credit?.value ?? ""),
    attribution: cleanText(
      metadata.Attribution?.value ?? ""
    ),
    attributionRequired:
      metadata.AttributionRequired?.value ?? "",
    copyrightNotice: cleanText(
      metadata.CopyrightNotice?.value ?? ""
    ),
    restrictions: cleanText(
      metadata.Restrictions?.value ?? ""
    ),
  };
}
