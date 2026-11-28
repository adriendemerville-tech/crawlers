import { createServerFn } from "@tanstack/react-start";

const SCAN_FIELDS =
  "created_at, has_json_ld, has_sitemap, has_robots_txt, has_meta_description, has_open_graph, has_twitter_cards, has_canonical, has_hreflang, has_https, is_mobile_friendly, has_viewport_meta, load_time_ms, error_404_count, dom_size_kb, total_requests, image_count, images_without_alt, css_files_count, js_files_count, ttfb_ms, fcp_ms, lcp_ms, cls_score";

/** Lecture publique agrégée de l'Observatoire, via le serveur (tables fermées au client). */
export const getObservatoryScans = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("scan_results")
    .select(SCAN_FIELDS)
    .order("created_at", { ascending: true });
  if (error) {
    console.error("observatory scans", error.message);
    return [];
  }
  return data ?? [];
});

export const getObservatorySectors = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("observatory_sectors")
    .select("*")
    .order("period", { ascending: true });
  if (error) {
    console.error("observatory sectors", error.message);
    return [];
  }
  return (data ?? []) as unknown as Record<string, string | number | null>[];
});
