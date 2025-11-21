import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { FormLabel } from "@/components/ui/form";
import { IMAGE_OPTIONS } from "@/data/constants";
import { ChevronDown } from "lucide-react";

interface ProfilePictureSelectorProps {
  value?: string;
  onChange: (value: string) => void;
}

export function ProfilePictureSelector({
  value,
  onChange,
}: ProfilePictureSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const profilePictures = Object.values(IMAGE_OPTIONS);
  const selectedImage = value || profilePictures[0];

  const handleSelect = (imageUrl: string) => {
    onChange(imageUrl);
    setIsOpen(false);
  };

  return (
    <div className="space-y-2">
      <FormLabel>Profile Picture</FormLabel>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start border border-black h-auto p-3"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src={selectedImage}
                  alt="Selected profile picture"
                />
                <AvatarFallback>PP</AvatarFallback>
              </Avatar>
              <span className="flex-1 text-left">Select Profile Picture</span>
              <ChevronDown className="h-4 w-4" />
            </div>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select Profile Picture</DialogTitle>
          </DialogHeader>
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                {/* Current Selection */}
                <div className="flex items-center justify-center">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={selectedImage} alt="Current selection" />
                    <AvatarFallback>PP</AvatarFallback>
                  </Avatar>
                </div>

                {/* Avatar Grid */}
                <div className="grid grid-cols-6 gap-2">
                  {profilePictures.map((imageUrl, index) => (
                    <Button
                      key={index}
                      type="button"
                      onClick={() => handleSelect(imageUrl)}
                      className={`rounded-full border-2 transition-all p-0 hover:scale-110 ${
                        selectedImage === imageUrl
                          ? "border-blue-500 ring-2 ring-blue-200"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      asChild
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={imageUrl}
                          alt={`Avatar option ${index + 1}`}
                        />
                        <AvatarFallback>{index + 1}</AvatarFallback>
                      </Avatar>
                    </Button>
                  ))}
                </div>

                {/* Select Button */}
                <div className="flex justify-center pt-2">
                  <Button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-8 bg-black hover:bg-gray-800 text-white"
                  >
                    Select
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </DialogContent>
      </Dialog>
    </div>
  );
}
