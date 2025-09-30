import { useQuery } from "@tanstack/react-query";
import * as apiClient from "../api-client";

export const useValidateToken = () => {
  return useQuery({
    queryKey: ["validateToken"],
    queryFn: apiClient.validateToken,
    retry: false,
  });
};