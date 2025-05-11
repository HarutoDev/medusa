import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const { slug } = req.params;

    if (!slug) {
        return res.status(400).json({ error: "Missing blog slug" });
    }

    const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).single();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    if (!data) {
        return res.status(404).json({ error: "Blog not found" });
    }

    return res.status(200).json({ blog: data });
}
