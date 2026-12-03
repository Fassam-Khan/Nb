import React from "react";
import { Input } from "../ui/input";

const LoginEmail = ({ placeholder, value, handler }) => {
  return (
    <div>
      <Input
        value={value}
        type="email"
        className="!h-12"
        placeholder={placeholder}
        onChange={(e) => handler(e)}
      />
    </div>
  );
};

export default LoginEmail;