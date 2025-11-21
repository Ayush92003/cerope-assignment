import { SetupForm } from "@/components/auth/SetupForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SetupPage() {
  return (
    <div className=" flex items-center justify-center p-2">
      <div className="w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Form */}
          <div className="flex flex-col justify-center mx-auto w-full max-w-md space-y-6">
            <Card className="bg-transparent border-0 shadow-none ">
              {/* Header */}
              <CardHeader className="text-center space-y-1">
                <CardTitle className="text-2xl font-bold tracking-tight">
                  Set up your User account
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SetupForm />
              </CardContent>
            </Card>
          </div>
          {/* Right side - Image */}
          <div className="order-first lg:order-last">
            <img
              src="/onboarding.png"
              alt="Signup"
              className="h-[300px] md:h-[450px] w-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
