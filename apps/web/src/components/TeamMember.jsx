import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

function TeamMember({ name, role, description, index = 0 }) {
  // Generate initials from name
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Generate a consistent color based on name
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-orange-500",
    "bg-pink-500",
  ];
  const colorIndex = name.length % colors.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div
              className={`w-16 h-16 rounded-xl ${colors[colorIndex]} flex items-center justify-center flex-shrink-0`}
            >
              <span className="text-white text-xl font-bold">{initials}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-foreground mb-1">
                {name}
              </h3>
              <p className="text-sm font-medium text-primary mb-2">{role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default TeamMember;
