import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Github, Heart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4">
      <Card className="max-w-md w-full text-center shadow-lg">
        <CardHeader className="space-y-4">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Cerope Assignment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-gray-600 leading-relaxed">
            Submission for the assignment of MERN stack developer position for
            Cerope.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>
                by the{" "}
                <a href="https://github.com/TheMercury1229" target="_blank">
                  Hardik Gujrathi
                </a>
              </span>
            </div>

            <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
              <a
                href="https://github.com/TheMercury1229/cerope-assignment"
                target="_blank"
              >
                <div className="flex items-center space-x-1">
                  <Github className="h-4 w-4" />
                  <span>Open Source</span>
                </div>
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
