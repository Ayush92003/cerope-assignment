"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Edit3 } from "lucide-react";
import { ProfilePictureSelector } from "@/components/auth/ProfilePictureSelector";
import { IMAGE_OPTIONS } from "@/data/constants";
import useAuthStore from "@/store/authStore";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phoneNumber: z.string().min(10, "Phone number must be 10 digits"),
  gender: z.enum(["male", "female", "other"]),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  country: z.string().min(1, "Country is required"),
  city: z.string().min(1, "City is required"),
  avatar: z.string().min(1, "Profile picture is required"),
});

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const { user, updateUser, isLoading } = useAuthStore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      gender: "male",
      dateOfBirth: "",
      country: "",
      city: "",
      avatar: Object.values(IMAGE_OPTIONS)[0],
    },
  });

  // Populate form with user data when it loads
  useEffect(() => {
    if (user) {
      form.reset({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        gender: user.gender || "male",
        dateOfBirth: user.dateOfBirth
          ? new Date(user.dateOfBirth).toISOString().split("T")[0]
          : "",
        country: user.country || "",
        city: user.city || "",
        avatar: user.avatar || Object.values(IMAGE_OPTIONS)[0],
      });
    }
  }, [user, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const userData = {
        ...values,
        dateOfBirth: new Date(values.dateOfBirth),
      };

      await updateUser(userData);
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update failed:", error);
    }
  }

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  return (
    <div className=" p-4">
      <div className="max-w-4xl mx-auto">
        <Card className=" ">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-semibold text-gray-900">
                Profile
              </CardTitle>
              {!isEditing && (
                <Button
                  size={"lg"}
                  onClick={handleEdit}
                  className="flex items-center gap-2"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  Personal Details
                </h3>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Left Column - Personal Info */}
                      <div className="md:col-span-2 space-y-6">
                        {/* Name Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-medium text-gray-600">
                                  First Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    disabled={!isEditing}
                                    className={`text-sm ${
                                      !isEditing
                                        ? "border-0 bg-transparent p-0 text-gray-900"
                                        : "border border-gray-300"
                                    }`}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-medium text-gray-600">
                                  Last Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    disabled={!isEditing}
                                    className={`text-sm ${
                                      !isEditing
                                        ? "border-0 bg-transparent p-0 text-gray-900"
                                        : "border border-gray-300"
                                    }`}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Email and Phone Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-medium text-gray-600">
                                  Email ID
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    disabled={true}
                                    className={`text-sm ${
                                      !isEditing
                                        ? "border-0 bg-transparent p-0 text-gray-900"
                                        : "border border-gray-300"
                                    }`}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-medium text-gray-600">
                                  Phone Number
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    disabled={!isEditing}
                                    className={`text-sm ${
                                      !isEditing
                                        ? "border-0 bg-transparent p-0 text-gray-900"
                                        : "border border-gray-300"
                                    }`}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Gender and DOB Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="gender"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-medium text-gray-600">
                                  Gender
                                </FormLabel>
                                <FormControl>
                                  {isEditing ? (
                                    <RadioGroup
                                      onValueChange={field.onChange}
                                      value={field.value}
                                      className="flex flex-wrap gap-4 mt-2"
                                    >
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                          value="male"
                                          id="male"
                                        />
                                        <Label
                                          htmlFor="male"
                                          className="text-sm"
                                        >
                                          Male
                                        </Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                          value="female"
                                          id="female"
                                        />
                                        <Label
                                          htmlFor="female"
                                          className="text-sm"
                                        >
                                          Female
                                        </Label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                          value="other"
                                          id="other"
                                        />
                                        <Label
                                          htmlFor="other"
                                          className="text-sm"
                                        >
                                          Other
                                        </Label>
                                      </div>
                                    </RadioGroup>
                                  ) : (
                                    <div className="text-sm text-gray-900 mt-2 capitalize">
                                      {field.value}
                                    </div>
                                  )}
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div>
                            <FormField
                              control={form.control}
                              name="dateOfBirth"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Date of Birth</FormLabel>
                                  <FormControl>
                                    {isEditing ? (
                                      <Input
                                        className="border border-black"
                                        placeholder="Date of Birth"
                                        type="date"
                                        {...field}
                                      />
                                    ) : (
                                      <div className="text-sm text-gray-900 mt-2">
                                        {field.value
                                          ? new Date(
                                              field.value
                                            ).toLocaleDateString()
                                          : "Not set"}
                                      </div>
                                    )}
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div>
                            <FormField
                              control={form.control}
                              name="country"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Country</FormLabel>
                                  <FormControl>
                                    {isEditing ? (
                                      <Input
                                        className="border border-black"
                                        placeholder="Country"
                                        {...field}
                                      />
                                    ) : (
                                      <div className="text-sm text-gray-900 mt-2">
                                        {field.value || "Not set"}
                                      </div>
                                    )}
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div>
                            <FormField
                              control={form.control}
                              name="city"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>City</FormLabel>
                                  <FormControl>
                                    {isEditing ? (
                                      <Input
                                        className="border border-black"
                                        placeholder="City"
                                        {...field}
                                      />
                                    ) : (
                                      <div className="text-sm text-gray-900 mt-2">
                                        {field.value || "Not set"}
                                      </div>
                                    )}
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Profile Picture */}
                      <div className="order-first md:order-last flex flex-col items-center space-y-4">
                        <FormField
                          control={form.control}
                          name="avatar"
                          render={({ field }) => (
                            <FormItem className="flex flex-col items-center">
                              {isEditing ? (
                                <ProfilePictureSelector
                                  value={field.value}
                                  onChange={field.onChange}
                                />
                              ) : (
                                <>
                                  <Avatar className="h-24 w-24">
                                    <AvatarImage
                                      src={field.value}
                                      alt="Profile picture"
                                    />
                                    <AvatarFallback>PP</AvatarFallback>
                                  </Avatar>
                                  <Button
                                    type="button"
                                    variant="link"
                                    className="text-xs text-blue-600"
                                    onClick={handleEdit}
                                  >
                                    Change Profile Picture
                                  </Button>
                                </>
                              )}
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                      <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleCancel}
                          disabled={isLoading}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="bg-black hover:bg-gray-800 text-white"
                        >
                          {isLoading ? "Saving..." : "Save Changes"}
                        </Button>
                      </div>
                    )}
                  </form>
                </Form>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
