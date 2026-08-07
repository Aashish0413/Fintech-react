import { signup } from "@/api/authApi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { registerSchema } from "@/schemas/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Gem } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

export function Signup() {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      toast.add({
        title: data?.message,
      });

      navigate("/login");
    },
    onError: (error) => {
      console.log(error?.response?.data);
      toast.add({
        title: error?.response?.data?.message || "Something went wrong",
      });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data) => mutation.mutate(data);

  return (
    <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-zinc-100 shadow-lg">
      <div className="w-full max-w-sm mx-auto">
        <h1 className="text-center font-semibold mb-4 text-xl flex items-center justify-center gap-1.5">
          <div className="bg-neutral-950 text-white size-7 flex items-center justify-center rounded-md">
            <Gem size={18} />
          </div>
          Fintech.
        </h1>
        <Card>
          <CardHeader>
            <CardTitle className={"text-xl font-medium text-center"}>
              Create your account
            </CardTitle>
            <CardDescription className={"text-center"}>
              Enter your email below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="fullname">Full Name</FieldLabel>
                  <Input
                    id="fullname"
                    type="text"
                    placeholder="John Doe"
                    aria-invalid={!!errors.fullName}
                    {...register("fullName")}
                  />

                  {errors.email && <FieldError errors={[errors.fullName]} />}
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />

                  {errors.email && <FieldError errors={[errors.email]} />}
                </Field>
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    id="password"
                    type="password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                  />

                  {errors.password && <FieldError errors={[errors.password]} />}
                </Field>
                <Field>
                  <Button type="submit">Create Account</Button>
                  <FieldDescription className="text-center">
                    Don&apos;t have an account? <Link to="/login">Login</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
