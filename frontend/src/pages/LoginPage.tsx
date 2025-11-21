import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className=" bg-login flex items-center justify-center p-2">
      <div className="w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Form */}
          <div className="flex flex-col justify-center mx-auto w-full max-w-md space-y-6">
            <Card className="bg-transparent border-0 shadow-none bg-[url('/authbg.png')] bg-no-repeat bg-cover ">
              {/* Header */}
              <CardHeader className="text-center space-y-1">
                <CardTitle className="text-2xl font-bold tracking-tight">
                  Welcome Back to Cerope
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm">
                  Your personalized fashion journey awaits.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </div>
          {/* Right side - Image */}
          <div className="order-first lg:order-last">
            <img
              src="/login.png"
              alt="Login"
              className="h-[300px] md:h-[450px] w-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
