import React from "react";
import { Button } from "../ui/button";
import { Eye, EyeClosed } from "lucide-react";
import { Input } from "../ui/input";

export const PasswordInput = ({
  field,
  classes,
  placeholder,
  autoComplete,
}: {
  field: any;
  classes?: string;
  placeholder?: string;
  autoComplete?: string;
}) => {
  const [visible, setVisible] = React.useState(false);
  return (
    <div className="relative w-full h-full">
      <Input
        placeholder={placeholder}
        type={visible ? "text" : "password"}
        className={`border border-black ${classes}`}
        autoComplete={autoComplete}
        {...field}
      />
      <Button
        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:bg-transparent focus:ring-0 "
        variant={"ghost"}
        size={"icon-sm"}
        type="button"
        onClick={() => setVisible(!visible)}
      >
        {visible ? (
          <EyeClosed className=" size-5" />
        ) : (
          <Eye className=" size-5" />
        )}
      </Button>
    </div>
  );
};
