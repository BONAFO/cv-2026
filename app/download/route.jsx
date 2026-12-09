import puppeteer from "puppeteer";

export async function GET(request) {
  let browser;

  try {
    const cvUrl = new URL("/cv", request.url).toString();

    browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
      ],
    });

    const page = await browser.newPage();

    await page.setViewport({
      width: 900,
      height: 1200,
      deviceScaleFactor: 1,
    });

    const response = await page.goto(cvUrl, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });

    if (!response?.ok()) {
      throw new Error("No se pudo cargar el documento HTML del CV.");
    }

    await page.emulateMediaType("print");

    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: false,
      displayHeaderFooter: false,
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm",
      },
    });

    return new Response(Buffer.from(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="CV.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Error generando el PDF:", error);

    return new Response("No se pudo generar el PDF.", {
      status: 500,
    });
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}