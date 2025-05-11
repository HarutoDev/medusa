import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    const categorySlug = req.query.category as string | undefined;

    if (!categorySlug) {
        const { data, error } = await supabase.from("blogs").select("*").order("created_at", { ascending: false });

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        return res.status(200).json({ blogs: data });
    }

    const { data: categories, error: categoryError } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", categorySlug)
        .limit(1);

    if (categoryError) {
        return res.status(500).json({ error: categoryError.message });
    }

    if (!categories || categories.length === 0) {
        return res.status(404).json({ error: "Category not found" });
    }

    const categoryId = categories[0].id;

    const { data: blogs, error: blogsError } = await supabase
        .from("blogs")
        .select("*")
        .eq("category_id", categoryId)
        .order("created_at", { ascending: false });

    if (blogsError) {
        return res.status(500).json({ error: blogsError.message });
    }

    return res.status(200).json({ blogs });
}
