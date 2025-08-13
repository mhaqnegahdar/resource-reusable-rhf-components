// Example usage: UserProfileForm.tsx (Updated)
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { RHFormContainer } from "@/modules/form/ui/components/RHFormContainer";
import { RHFInput } from "@/modules/form/ui/components/RHFInput";

// Define the form schema with Zod
const formSchema = z.object({
  username: z
    .string()
    .min(2, "Username must be at least 2 characters")
    .max(50, "Username must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  age: z
    .number()
    .min(18, "Age must be at least 18")
    .max(120, "Age must be less than 120"),
  role: z.union([
    z.literal("admin"),
    z.literal("user"),
    z.literal("moderator"),
  ]),
  bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function UserProfileForm() {
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      age: 18,
      bio: "",
      terms: false,
    },
    mode: "onChange",
  });

  const onSubmit = async (data: FormData) => {
    try {
      setSubmitStatus({ type: null, message: "" });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Form submitted:", data);

      setSubmitStatus({
        type: "success",
        message: "User profile has been created successfully!",
      });

      form.reset();

      setTimeout(() => {
        setSubmitStatus({ type: null, message: "" });
      }, 3000);
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    }
  };

  const roleOptions = [
    { value: "user", label: "User" },
    { value: "moderator", label: "Moderator" },
    { value: "admin", label: "Admin" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="space-y-2 mb-6">
        <h1 className="text-2xl font-bold">Create User Profile</h1>
        <p className="text-muted-foreground">
          Fill out the form below to create a new user profile.
        </p>
      </div>

      <RHFormContainer
        form={form}
        onSubmit={onSubmit}
        submitText="Create Profile"
        loadingText="Creating Profile..."
        status={submitStatus}
        showDebug={true}
      >
        <RHFInput
          name="username"
          control={form.control}
          type="text"
          label="Username"
          placeholder="johndoe"
          description="This will be your public display name."
        />

        <RHFInput
          name="email"
          control={form.control}
          type="email"
          label="Email"
          placeholder="john@example.com"
        />

        <RHFInput
          name="age"
          control={form.control}
          type="number"
          label="Age"
          placeholder="25"
          description="You must be at least 18 years old."
        />

        <RHFInput
          name="role"
          control={form.control}
          type="select"
          label="Role"
          placeholder="Select a role"
          description="Choose your role in the application."
          options={roleOptions}
        />

        <RHFInput
          name="bio"
          control={form.control}
          type="textarea"
          label="Bio"
          placeholder="Tell us a little bit about yourself"
          description="Optional. Maximum 500 characters."
          rows={4}
        />

        <RHFInput
          name="terms"
          control={form.control}
          type="checkbox"
          label="Accept terms and conditions"
          description="You agree to our Terms of Service and Privacy Policy."
        />
      </RHFormContainer>
    </div>
  );
}
