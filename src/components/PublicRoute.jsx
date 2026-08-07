import { me } from "@/api/authApi";
import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";

export function PublicRoute() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: me,
    retry: false,
  });

  if (isLoading) return <div>Loading...</div>;

  if (data && !isError) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
