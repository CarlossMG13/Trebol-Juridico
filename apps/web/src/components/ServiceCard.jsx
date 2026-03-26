import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";

function ServiceCard({ icon: Icon, title, description, benefits, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-border">
        <CardHeader>
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription className="text-base leading-relaxed mt-2">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <span className="text-sm font-semibold text-foreground block mb-3">
              Beneficios:
            </span>
            <ul className="space-y-2">
              {benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary mt-1 flex-shrink-0">•</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default ServiceCard;
