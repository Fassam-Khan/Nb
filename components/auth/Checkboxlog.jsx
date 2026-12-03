"use client";

import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

export function CheckboxBasic({ checked, onCheckedChange }) {
  const [isCheck, setIsCheck] = useState(false);

  const handleChange = (checked) => {
    setIsCheck(checked);
  };


  return (
    <FieldGroup>
      <Field orientation="horizontal">
        <Checkbox
          checked={checked}
          onCheckedChange={onCheckedChange}
          id="terms-checkbox-basic"
          name="terms-checkbox-basic"
        />

        <FieldLabel htmlFor="terms-checkbox-basic">
          Email with news and offers
        </FieldLabel>
      </Field>
    </FieldGroup>
  );
}