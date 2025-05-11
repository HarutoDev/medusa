import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const { data, error } = await supabase.from("categories").select("*").order("created_at", { ascending: false });

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({ categories: data });
}
