import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Inquiry } from "@/types/catalog";

export function useCreateInquiry() {
  return useMutation({
    mutationFn: async (inquiry: {
      product_id: string;
      product_title: string;
      name: string;
      phone: string;
      email: string;
    }) => {
      const { data, error } = await supabase
        .from("inquiries")
        .insert(inquiry)
        .select()
        .single();
      if (error) throw error;
      return data as Inquiry;
    },
  });
}

export function useInquiries() {
  return useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Inquiry[];
    },
  });
}

export function useMarkInquiryRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, is_read }: { id: string; is_read: boolean }) => {
      const { error } = await supabase
        .from("inquiries")
        .update({ is_read })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["inquiries"] }),
  });
}
