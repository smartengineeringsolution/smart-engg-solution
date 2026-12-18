
"use client";

import { useEffect } from "react";

export function VisitorCounter() {
  useEffect(() => {
    const timer = window.setInterval(() => {
      const goatcounter = (
        window as Window & {
          goatcounter?: {
            visit_count?: (options: {
              append: string;
              path: string;
              type: "html";
            }) => void;
          };
        }
      ).goatcounter;

      if (goatcounter?.visit_count) {
        window.clearInterval(timer);

        goatcounter.visit_count({
          append: "#visitor-counter",
          path: "TOTAL",
          type: "html",
        });
      }
    }, 200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      id="visitor-counter"
      style={{
        textAlign: "center",
        padding: "18px",
        fontSize: "14px",
        color: "#64748b",
      }}
    >
      👁 Total Website Visitors
    </div>
  );
}
