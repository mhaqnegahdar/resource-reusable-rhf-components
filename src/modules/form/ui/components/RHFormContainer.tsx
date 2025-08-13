"use client";

import { ReactNode } from "react";
import { FieldValues, UseFormReturn, SubmitHandler } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

interface FormStatus {
  type: "success" | "error" | null;
  message: string;
}

interface RHFormContainerProps<TFieldValues extends FieldValues = FieldValues> {
  form: UseFormReturn<TFieldValues>;
  onSubmit: SubmitHandler<TFieldValues>;
  children: ReactNode;
  submitText?: string;
  loadingText?: string;
  className?: string;
  status?: FormStatus;
  showDebug?: boolean;
}

export function RHFormContainer<
  TFieldValues extends FieldValues = FieldValues
>({
  form,
  onSubmit,
  children,
  submitText = "Submit",
  loadingText = "Submitting...",
  className = "space-y-6",
  status,
  showDebug = false,
}: RHFormContainerProps<TFieldValues>) {
  return (
    <div className="space-y-6">
      {/* Status Alert */}
      {status?.type && (
        <Alert
          className={
            status.type === "error" ? "border-destructive" : "border-green-500"
          }
        >
          {status.type === "success" ? (
            <CheckCircle className="h-4 w-4 text-green-500" />
          ) : (
            <XCircle className="h-4 w-4 text-destructive" />
          )}
          <AlertDescription
            className={status.type === "success" ? "text-green-700" : ""}
          >
            {status.message}
          </AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
          {children}

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full"
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {loadingText}
              </>
            ) : (
              submitText
            )}
          </Button>
        </form>
      </Form>

      {/* Debug Panel */}
      {showDebug && (
        <div className="mt-8 p-4 bg-muted rounded-lg">
          <h3 className="font-semibold mb-2">Form State (Debug)</h3>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(
              {
                values: form.getValues(),
                errors: form.formState.errors,
                isValid: form.formState.isValid,
                isDirty: form.formState.isDirty,
                touchedFields: form.formState.touchedFields,
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
    </div>
  );
}
