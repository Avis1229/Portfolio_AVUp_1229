import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Core: Python & AI/ML
  { name: "Python", level: 92, category: "ai-ml" },
  { name: "Computer Vision (OpenCV / YOLOv8)", level: 90, category: "ai-ml" },
  { name: "PyTorch & Deep Learning", level: 88, category: "ai-ml" },
  { name: "Scikit-learn & Machine Learning", level: 88, category: "ai-ml" },
  { name: "NLP & Data Analysis (Pandas / NumPy)", level: 85, category: "ai-ml" },
  { name: "TensorFlow & ResNet50", level: 82, category: "ai-ml" },

  // IoT & Robotics
  { name: "Raspberry Pi 4 & Edge AI", level: 90, category: "iot" },
  { name: "ESP32 & Arduino", level: 88, category: "iot" },
  { name: "Sensor Integration (BME280, CSI Cam, Soil)", level: 85, category: "iot" },
  { name: "MQTT, I2C & GPIO", level: 82, category: "iot" },
  { name: "ROS 2 & Autonomous UGV", level: 78, category: "iot" },

  // Data, Embedded & Tools
  { name: "Git / GitHub & Linux (Ubuntu)", level: 85, category: "tools" },
  { name: "Streamlit & Flask (Python Apps)", level: 82, category: "tools" },
  { name: "C / C++ (Embedded)", level: 78, category: "tools" },
  { name: "Docker & Cloud Deploy (HF / Render)", level: 78, category: "tools" },
  { name: "SQL & Power BI", level: 75, category: "tools" },

  // Web & Supporting Languages (<= 60%)
  { name: "HTML5 & CSS3", level: 58, category: "web" },
  { name: "JavaScript", level: 55, category: "web" },
  { name: "React & Tailwind CSS", level: 55, category: "web" },
  { name: "Java & Dart", level: 55, category: "web" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "iot", label: "IoT & Robotics" },
  { id: "tools", label: "Data & Tools" },
  { id: "web", label: "Web (Supporting)" },
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg"> {skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
