import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as apiClient from "../api-client";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";

const SignOutButton = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { showToast } = useAppContext();

  const mutation = useMutation({
    mutationFn: apiClient.signOut,
    onSuccess: async () => {
      showToast({ message: "Signed Out!", type: "SUCCESS" });
      await queryClient.invalidateQueries({ queryKey: ["validateToken"] });
      navigate("/");
    },
    onError: (error: Error) => {
      showToast({ message: error.message, type: "ERROR" });
    },
  })

  const handleClick = () => {
    mutation.mutate();
  };

  return (
    <button
      className="cursor-pointer text-blue-600 px-3 font-bold bg-white hover:bg-gray-100"
      onClick={handleClick}
    >Sign Out</button>
  );
};

export default SignOutButton;