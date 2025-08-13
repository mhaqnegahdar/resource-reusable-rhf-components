"use client";

import { FieldValues } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RHFInputProps } from "@/modules/form/lib/types";

export function RHFInput<TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  label,
  placeholder,
  description,
  disabled = false,
  className,
  ...props
}: RHFInputProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            {(() => {
              switch (props.type) {
                case "text":
                case "email":
                case "password":
                  return (
                    <Input
                      type={props.type}
                      placeholder={placeholder}
                      disabled={disabled}
                      {...field}
                    />
                  );

                case "number":
                  return (
                    <Input
                      type="number"
                      placeholder={placeholder}
                      disabled={disabled}
                      {...field}
                      onChange={(e) =>
                        field.onChange(parseInt(e.target.value) || 0)
                      }
                    />
                  );

                case "textarea":
                  return (
                    <Textarea
                      placeholder={placeholder}
                      disabled={disabled}
                      rows={props.rows || 3}
                      {...field}
                    />
                  );

                case "select":
                  return (
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={disabled}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={placeholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {props.options.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  );

                case "checkbox":
                  return (
                    <div className="flex flex-row items-start space-x-3 space-y-0">
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={disabled}
                      />
                      <div className="space-y-1 leading-none">
                        {label && (
                          <FormLabel className="text-sm font-normal">
                            {label}
                          </FormLabel>
                        )}
                      </div>
                    </div>
                  );

                default:
                  return null;
              }
            })()}
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
