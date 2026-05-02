import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, prompt, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }
    if (!imageBase64 || !prompt) {
      return NextResponse.json({ error: "Image and prompt are required" }, { status: 400 });
    }

    // Step 1: Upload the base64 image to fal.ai storage to get a URL
    const base64Data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, "");
    const mimeMatch = imageBase64.match(/^data:(image\/[a-z]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";

    const binaryStr = Buffer.from(base64Data, "base64");
    const blob = new Blob([binaryStr], { type: mimeType });

    const formData = new FormData();
    formData.append("file", blob, `upload.${mimeType.split("/")[1]}`);

    const uploadRes = await fetch("https://fal.run/fal-ai/storage/upload", {
      method: "POST",
      headers: {
        Authorization: `Key ${apiKey}`,
      },
      body: formData,
    });

    if (!uploadRes.ok) {
      const uploadErr = await uploadRes.text();
      console.error("Upload error:", uploadErr);
      return NextResponse.json(
        { error: "Failed to upload image. Please check your API key." },
        { status: uploadRes.status }
      );
    }

    const uploadData = await uploadRes.json();
    const imageUrl = uploadData.url;

    if (!imageUrl) {
      return NextResponse.json({ error: "Failed to get image URL after upload" }, { status: 500 });
    }

    // Step 2: Run the Nano Banana Pro model (fal-ai/nano-banana-pro/edit)
    const falRes = await fetch("https://fal.run/fal-ai/nano-banana-pro/edit", {
      method: "POST",
      headers: {
        Authorization: `Key ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: `This is a photo of a real person. ${prompt} Keep the face, identity, and overall photo composition unchanged. Only modify the makeup/skincare elements described. Make the result look photorealistic and natural.`,
        image_urls: [imageUrl],
        num_images: 1,
        aspect_ratio: "auto",
        output_format: "jpeg",
        resolution: "1K",
      }),
    });

    if (!falRes.ok) {
      const falErr = await falRes.text();
      console.error("fal.ai error:", falErr);
      return NextResponse.json(
        { error: "Image generation failed. Please try again." },
        { status: falRes.status }
      );
    }

    const falData = await falRes.json();

    // fal.ai returns images array
    const resultImageUrl = falData.images?.[0]?.url ?? falData.image?.url ?? null;

    if (!resultImageUrl) {
      return NextResponse.json(
        { error: "No result image returned from API" },
        { status: 500 }
      );
    }

    return NextResponse.json({ resultUrl: resultImageUrl });
  } catch (err) {
    console.error("Try-on API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
